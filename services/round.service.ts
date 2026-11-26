import prisma from "@/lib/prisma";
import {
  getRoomByCode,
  getRoomById,
  isRoomMember,
  isRoomOwner,
} from "./room.service";
import { RoundMemberType, RoundStatus } from "@/app/generated/prisma/enums";
import { PlayerRoundResultInput, RoundMemberInput } from "@/types";

const numberOfPlayersAllowed = 2;

export const isRoundRuler = async (roundId: number, userId: number) => {
  try {
    const roundMember = await prisma.roundMembers.findFirst({
      where: {
        roundId,
        userId,
      },
    });

    if (!roundMember) {
      return null;
    }

    return roundMember.type === "RULER";
  } catch (error) {
    return null;
  }
};

export const isRoundRulerByCode = async (roomCode: string, userId: number) => {
  try {
    const room = await prisma.rooms.findUnique({
      where: {
        code: roomCode,
      },
    });

    if (!room) {
      return false;
    }

    const round = await prisma.rounds.findUnique({
      where: {
        roomId_roundNumber: {
          roomId: room.id,
          roundNumber: room.currentRound,
        },
      },
    });

    if (!round) {
      return false;
    }

    const roundMember = await prisma.roundMembers.findFirst({
      where: {
        roundId: round.id,
        userId,
      },
    });

    if (!roundMember) {
      return null;
    }

    return roundMember.type === "RULER";
  } catch (error) {
    return null;
  }
};

export const createRound = async (
  roomCode: string,
  userId: number,
  rulerId: number,
) => {
  try {
    const room = await prisma.rooms.findUnique({
      where: {
        code: roomCode,
      },
    });

    if (!room) {
      return null;
    }

    if (!(await isRoomOwner(room.id, userId))) {
      return null;
    }

    const roundNumber = room.currentRound + 1;
    const createdRound = await prisma.$transaction(async (tx) => {
      const round = await tx.rounds.create({
        data: {
          roomId: room.id,
          roundNumber,
          roundDuration: 0,
        },
      });

      await tx.rooms.update({
        where: {
          id: room.id,
        },
        data: {
          currentRound: roundNumber,
        },
      });

      await tx.roundMembers.create({
        data: {
          type: RoundMemberType.RULER,
          roomId: room.id,
          roundId: round.id,
          userId: rulerId,
        },
      });

      return round;
    });

    return createdRound;
  } catch (error) {
    return null;
  }
};

export const updateRoundRuler = async (
  roomCode: string,
  userId: number,
  newRulerId: number,
  oldRulerId: number,
) => {
  try {
    const room = await prisma.rooms.findUnique({
      where: {
        code: roomCode,
      },
    });

    if (!room) {
      return null;
    }

    if (!(await isRoomOwner(room.id, userId))) {
      return null;
    }

    const updatedRoundMember = await prisma.$transaction(async (tx) => {
      const round = await tx.rounds.findUnique({
        where: {
          roomId_roundNumber: {
            roomId: room.id,
            roundNumber: room.currentRound,
          },
        },
      });

      if (!round) {
        return;
      }

      await tx.roundMembers.update({
        where: {
          roundId_userId: {
            roundId: round?.id,
            userId: oldRulerId,
          },
          type: "RULER",
        },
        data: {
          userId: newRulerId,
        },
      });

      return round;
    });

    return updatedRoundMember;
  } catch (error) {
    return null;
  }
};

export const setRoundRuler = async (
  roomCode: string,
  userId: number,
  rulerId: number,
) => {
  try {
    const room = await prisma.rooms.findUnique({
      where: {
        code: roomCode,
      },
    });

    if (!room) {
      return null;
    }

    if (!(await isRoomOwner(room.id, userId))) {
      return null;
    }

    const RoundMember = await prisma.$transaction(async (tx) => {
      const round = await tx.rounds.findUnique({
        where: {
          roomId_roundNumber: {
            roomId: room.id,
            roundNumber: room.currentRound,
          },
        },
      });

      if (!round) {
        return;
      }

      await tx.roundMembers.create({
        data: {
          roundId: round?.id,
          userId: rulerId,
          type: "RULER",
          roomId: room.id,
        },
      });

      return round;
    });

    return RoundMember;
  } catch (error) {
    return null;
  }
};

export const getRoundPlayers = async (
  roomId: number,
  roundId: number,
  userId: number,
) => {
  try {
    const room = await getRoomById(roomId);
    const roundPlayers = await prisma.roundMembers.findMany({
      where: {
        roundId,
        type: "PLAYER",
      },
    });

    if (
      !roundPlayers ||
      roundPlayers.length !== 2 ||
      !room ||
      !(await isRoomMember(room.id, userId))
    ) {
      return null;
    }

    return roundPlayers;
  } catch (error) {
    return null;
  }
};

export const getRoundRuler = async (
  roomCode: string,
  roundId: number,
  userId: number,
) => {
  try {
    const room = await getRoomByCode(roomCode, userId);
    const roundRuler = await prisma.roundMembers.findMany({
      where: {
        roundId,
        type: "RULER",
      },
    });

    if (
      !roundRuler ||
      roundRuler.length !== 1 ||
      !room ||
      !(await isRoomMember(room.id, userId))
    ) {
      return null;
    }

    return roundRuler[0];
  } catch (error) {
    return null;
  }
};

export const getRound = async (roundId: number, userId: number) => {
  try {
    const round = await prisma.rounds.findUnique({
      where: {
        id: roundId,
      },
    });

    if (!round || !(await isRoomMember(round.roomId, userId))) {
      return null;
    }

    return round;
  } catch (error) {
    return null;
  }
};

export const getCurrentRound = async (
  roomCode: string,
  userId: number,
  includeFinished = false,
) => {
  try {
    const room = await getRoomByCode(roomCode, userId);
    if (!room || !(await isRoomMember(room.id, userId))) {
      return null;
    }

    const currentRound = room.currentRound;
    const round = await prisma.rounds.findUnique({
      where: {
        roomId_roundNumber: {
          roomId: room.id,
          roundNumber: currentRound,
        },
        ...(!includeFinished && {
          status: { not: RoundStatus.FINISHED },
        }),
      },
    });

    return round;
  } catch (error) {
    return null;
  }
};

export const addMemberToRound = async (
  roundId: number,
  roomId: number,
  userId: number,
  type: RoundMemberType,
) => {
  try {
    const roomMember = await isRoomMember(roomId, userId);
    if (!roomMember) {
      return null;
    }

    const roundMemberAdded = await prisma.roundMembers.create({
      data: {
        roundId,
        roomId,
        userId,
        type,
      },
    });

    return roundMemberAdded;
  } catch (error) {
    return null;
  }
};

export const removeMemberFromRound = async (
  roundId: number,
  userId: number,
) => {
  try {
    return await prisma.roundMembers.delete({
      where: {
        roundId_userId: {
          roundId,
          userId,
        },
      },
    });
  } catch (error) {
    return null;
  }
};

export const startRound = async (
  userId: number,
  roomId: number,
  roundId: number,
  roundDuration: number,
  roundPlayersViewers: RoundMemberInput[],
  turnDuration?: number,
) => {
  try {
    let playerCount = 0;
    if (!(await isRoundRuler(roundId, userId))) {
      return null;
    }

    const round = await prisma.rounds.findUnique({
      where: {
        id: roundId,
        roomId,
      },
    });

    if (!round) {
      return null;
    }

    if (round.status !== RoundStatus.WAITING) {
      return null;
    }

    for (const item of roundPlayersViewers) {
      if (
        !(await isRoomMember(roomId, item.userId)) ||
        item.type === RoundMemberType.RULER
      ) {
        return null;
      }
      if (item.type === RoundMemberType.PLAYER) {
        playerCount++;
      }
    }

    if (playerCount != numberOfPlayersAllowed) {
      return null;
    }

    const roundRuler = (
      await prisma.roundMembers.findMany({
        where: {
          roundId,
        },
        select: {
          type: true,
        },
      })
    ).filter((item) => item.type === RoundMemberType.RULER);

    if (roundRuler.length !== 1) {
      return null;
    }

    const result = await prisma.$transaction(async (tx) => {
      for (const item of roundPlayersViewers) {
        await tx.roundMembers.create({
          data: {
            roundId,
            roomId,
            userId: item.userId,
            type: item.type,
          },
        });

        if (item.type === "PLAYER") {
          await tx.roundWords.create({
            data: {
              roundId,
              playerId: item.userId,
              word: item.word!,
            },
          });
        }
      }

      const updatedRound = await tx.rounds.update({
        where: {
          id: roundId,
        },
        data: {
          status: RoundStatus.PLAYING,
          roundDuration,
          ...(turnDuration !== undefined && { turnDuration }),
          startedAt: new Date(),
        },
      });

      return updatedRound;
    });

    return result;
  } catch (error) {
    return null;
  }
};

export const endRound = async (
  userId: number,
  roomId: number,
  roundId: number,
) => {
  try {
    if (
      !(await isRoomOwner(roomId, userId)) &&
      !(await isRoundRuler(roundId, userId))
    ) {
      return null;
    }

    const round = await prisma.rounds.findUnique({
      where: {
        id: roundId,
        roomId,
      },
    });

    if (!round) {
      return null;
    }

    if (round.status === RoundStatus.FINISHED) {
      return null;
    }

    const updatedRound = await setRoundStatus(
      roomId,
      roundId,
      userId,
      RoundStatus.FINISHED,
    );

    return updatedRound;
  } catch (error) {
    return null;
  }
};

export const getRoundMembers = async (
  roomId: number,
  roundId: number,
  userId: number,
) => {
  try {
    if (!(await isRoomMember(roomId, userId))) {
      return null;
    }

    const roundMembers = await prisma.roundMembers.findMany({
      where: {
        roundId,
        roomId,
      },
    });

    return roundMembers;
  } catch (error) {
    return null;
  }
};

export const getRoundMember = async (
  roomId: number,
  roundId: number,
  memberId: number,
  userId: number,
) => {
  try {
    if (
      !(await isRoomMember(roomId, memberId)) ||
      !(await isRoomMember(roomId, userId))
    ) {
      return null;
    }

    const roundMember = await prisma.roundMembers.findUnique({
      where: {
        roundId_userId: {
          roundId,
          userId: memberId,
        },
      },
    });

    return roundMember;
  } catch (error) {
    return null;
  }
};

export const addRoundWord = async (
  rulerId: number,
  roomId: number,
  roundId: number,
  playerId: number,
  word: string,
  { isUpdate = false }: { isUpdate?: boolean },
) => {
  try {
    const roundMembers = await getRoundMembers(roomId, roundId, rulerId);
    if (!roundMembers) {
      return null;
    }

    const roundPlayerAndRuler = roundMembers.filter((item) =>
      [rulerId, playerId].includes(item.userId),
    );

    if (roundPlayerAndRuler.length !== 2) {
      return null;
    }

    const ruler = roundPlayerAndRuler.find(
      (item) => item.userId === rulerId && item.type === RoundMemberType.RULER,
    );
    if (!ruler) {
      return null;
    }

    const player = roundPlayerAndRuler.find(
      (item) =>
        item.userId === playerId && item.type === RoundMemberType.PLAYER,
    );
    if (!player) {
      return null;
    }

    if (isUpdate) {
      const updatedRoundWord = await prisma.roundWords.update({
        where: {
          roundId_playerId: {
            roundId,
            playerId: player.userId,
          },
        },
        data: {
          word,
        },
      });

      return updatedRoundWord;
    }
    const createdRoundWord = await prisma.roundWords.create({
      data: {
        roundId,
        playerId: player.userId,
        word,
      },
    });

    return createdRoundWord;
  } catch (error) {
    return null;
  }
};

export const getRoundWords = async (
  userId: number,
  roomId: number,
  roundId: number,
) => {
  try {
    if (!(await isRoomMember(roomId, userId))) {
      return null;
    }

    const roundMembers = await getRoundMembers(roomId, roundId, userId);

    if (!roundMembers) {
      return null;
    }

    let roundWords = await prisma.roundWords.findMany({
      where: {
        roundId,
      },
    });

    return roundWords;
  } catch (error) {
    return null;
  }
};

export const getRoundOpponentWord = async (
  userId: number,
  roomId: number,
  roundId: number,
) => {
  try {
    if (!(await isRoomMember(roomId, userId))) {
      return null;
    }

    const roundMembers = await getRoundMembers(roomId, roundId, userId);

    if (!roundMembers) {
      return null;
    }

    const opponent = roundMembers.find(
      (item) => item.type === RoundMemberType.PLAYER && item.userId !== userId,
    );

    if (!opponent) {
      return null;
    }

    const roundWords = await prisma.roundWords.findUnique({
      where: {
        roundId_playerId: {
          roundId,
          playerId: opponent.userId,
        },
      },
    });

    return roundWords;
  } catch (error) {
    return null;
  }
};

export const getRoundMyWord = async (
  userId: number,
  roomId: number,
  roundId: number,
) => {
  try {
    if (!(await isRoomMember(roomId, userId))) {
      return null;
    }

    const roundMembers = await getRoundMembers(roomId, roundId, userId);

    if (!roundMembers) {
      return null;
    }

    const me = roundMembers.find(
      (item) => item.type === RoundMemberType.PLAYER && item.userId === userId,
    );

    if (!me) {
      return null;
    }

    const roundStatus = await getRoundStatus(roomId, roundId, userId);
    if (!roundStatus) {
      return null;
    }

    if (roundStatus !== RoundStatus.FINISHED) {
      return null;
    }
    const roundWords = await prisma.roundWords.findUnique({
      where: {
        roundId_playerId: {
          roundId,
          playerId: me.userId,
        },
      },
    });

    return roundWords;
  } catch (error) {
    return null;
  }
};

export const setRoundStatus = async (
  roomId: number,
  roundId: number,
  userId: number,
  status: RoundStatus,
) => {
  try {
    if (
      !(await isRoomOwner(roomId, userId)) &&
      !(await isRoundRuler(roundId, userId))
    ) {
      return null;
    }

    const roundUpdated = await prisma.rounds.update({
      where: {
        id: roundId,
        roomId,
      },
      data: {
        status,
      },
    });

    return roundUpdated;
  } catch (error) {
    return null;
  }
};

export const getRoundStatus = async (
  roomId: number,
  roundId: number,
  userId: number,
) => {
  try {
    if (!(await isRoomMember(roomId, userId))) {
      return null;
    }

    const status = (
      await prisma.rounds.findUnique({
        where: {
          id: roundId,
          roomId,
        },
        select: {
          status: true,
        },
      })
    )?.status;

    if (!status) {
      return null;
    }

    return status;
  } catch (error) {
    return null;
  }
};

export const getUserRoundRule = async (
  userId: number,
  roundId: number,
  roomId: number,
) => {
  try {
    if (!(await isRoomMember(roomId, userId))) {
      return null;
    }

    const rule = (
      await prisma.roundMembers.findUnique({
        where: {
          roundId_userId: {
            roundId,
            userId,
          },
        },
        select: {
          type: true,
        },
      })
    )?.type;
    return rule;
  } catch (error) {
    return null;
  }
};

export const finalizeRound = async (
  userId: number,
  roomId: number,
  roundId: number,
  playerResults: PlayerRoundResultInput[],
) => {
  try {
    if (
      !(await isRoomOwner(roomId, userId)) &&
      !(await isRoundRuler(roundId, userId))
    ) {
      return null;
    }

    const roundStatus = await getRoundStatus(roomId, roundId, userId);
    if (roundStatus !== "PLAYING") {
      return null;
    }

    if (playerResults.length !== 2) {
      return null;
    }

    const finalizedRound = await prisma.$transaction(async (tx) => {
      for (const playerResult of playerResults) {
        await tx.roundPlayerResults.create({
          data: {
            roundId,
            userId: playerResult.playerId,
            result: playerResult.result,
          },
        });

        if (playerResult.result === "WIN") {
          await tx.roomMembers.update({
            where: {
              roomId_userId: {
                roomId,
                userId: playerResult.playerId,
              },
            },
            data: {
              wins: {
                increment: 1,
              },
            },
          });
        }
      }

      return await tx.rounds.update({
        where: {
          id: roundId,
          roomId,
        },
        data: {
          status: "FINISHED",
        },
      });
    });

    return finalizedRound;
  } catch (error) {
    return null;
  }
};
