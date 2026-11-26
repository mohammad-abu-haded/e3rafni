"use client";

import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { toast } from "react-toastify";
import styles from "./RoundPage.module.css";
import {
  ApiResponse,
  CardWithUsage,
  RoomMember,
  Round,
  RoundMember,
  User,
  VisiblePlayerWord,
} from "@/types";
import { GetData, PatchData, PostData } from "@/services/api.service";
import { RoundMemberType, RoundStatus } from "@/app/generated/prisma/enums";
import {
  fetchRoomMembers,
  fetchRoundMembers,
  fetchVisiblePlayerWords,
} from "@/services/room-api.service";
import ConfirmCardDialog from "../ConfirmCardDialog/ConfirmCardDialog";
import ActionButton from "../ActionButton/ActionButton";
import { API_ERROR_RESPONSE } from "@/constant/api.constants";
import { useRouter } from "next/navigation";
import { getCurrentTurnPlayer } from "@/utils/round";
import RoundHeader from "../RoundHeader/RoundHeader";
import RoundProgress from "../RoundProgress/RoundProgress";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";
const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL, {
  withCredentials: true,
});

interface IProps {
  roomCode: string;
  userId: number;
}

const RoundPage = ({ roomCode, userId }: IProps) => {
  const router = useRouter();
  const [roomMembers, setRoomMembers] = useState<RoomMember[]>([]);
  const roomMembersRef = useRef<RoomMember[]>([]);
  const roomCardsRef = useRef<CardWithUsage[]>([]);
  const [roundMembers, setRoundMembers] = useState<RoundMember[]>([]);
  const [round, setRound] = useState<Round>();
  const [roomCards, setRoomCards] = useState<CardWithUsage[]>([]);
  const [roundRule, setRoundRule] = useState<RoundMemberType>();
  const [playerWords, setPlayerWords] = useState<VisiblePlayerWord[]>([]);
  const [selectedCard, setSelectedCard] = useState<CardWithUsage>();
  const [editingPlayerId, setEditingPlayerId] = useState<number | null>(null);
  const [editedWord, setEditedWord] = useState("");
  const [isUpdatingWord, setIsUpdatingWord] = useState(false);
  const redirectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getRoomMembers = async () => {
    const result = await fetchRoomMembers(roomCode);

    if (result.hasError) {
      router.replace(`/rooms/${roomCode}`);
    }

    const members = result.roomMembers ?? [];

    roomMembersRef.current = members;
    setRoomMembers(members);
  };

  const getRoundMembers = async () => {
    const result = await fetchRoundMembers(roomCode);

    if (result.hasError) {
      router.replace(`/rooms/${roomCode}`);
    }

    const fetchedRoundMembers = result.roundMembers ?? [];

    setRoundMembers(fetchedRoundMembers);
    setRoundRule(
      fetchedRoundMembers.find((member) => member.userId === userId)?.type,
    );
  };

  const getPlayerWords = async (playerEditedId?: number) => {
    const result = await fetchVisiblePlayerWords(roomCode);

    if (result.hasError) {
      router.replace(`/rooms/${roomCode}`);
    }

    setPlayerWords(result.visiblePlayerWords ?? []);

    if (playerEditedId !== undefined) {
      const playerName = roomMembersRef.current.find(
        (item) => item.userId === playerEditedId,
      )?.user.name;
      if (playerName) {
        toast.success(`تم تعديل كلمة اللاعب ${playerName}`);
      }
    }
  };

  const getRoomCards = async () => {
    const result: ApiResponse<CardWithUsage[]> = await GetData(
      `/api/rooms/${roomCode}/cards/usage`,
    );

    if (result?.success && result.data) {
      const roomCard = result.data;
      roomCardsRef.current = roomCard;
      setRoomCards(roomCard);
    }
  };

  const getRound = async () => {
    const result: ApiResponse<Round> = await GetData(
      `/api/rooms/${roomCode}/rounds`,
    );

    if (
      !result?.success ||
      !result.data ||
      result.data.status !== RoundStatus.PLAYING
    ) {
      toast.error("لم تبدأ الجولة بعد");
      router.replace(`/rooms/${roomCode}`);
    }

    setRound(result.data);
  };

  const getRoundData = async () => {
    await getRoomMembers();
    await getRoundMembers();
    await getPlayerWords();
    await getRoomCards();
    await getRound();
  };

  const handleUseCard = async (card: CardWithUsage) => {
    try {
      const result: ApiResponse =
        (await PostData(
          `/api/rooms/${roomCode}/rounds/players/cards/${card.cardId}/use`,
        )) || API_ERROR_RESPONSE;

      if (result.success) {
        toast.success(result.message);
        getRoomCards();
        socket.emit("round:card-used", roomCode, userId, card.cardId);
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error("حدث خطأ أثناء استخدام الكرت");
    }
  };

  const handleUpdatePlayerWord = async () => {
    if (editingPlayerId === null || !editedWord) {
      toast.error("يرجى إدخال كلمة صحيحة");
      return;
    }

    if (editedWord.length > 100) {
      toast.error("كلمة اللاعب يجب ألا تتجاوز 100 حرف");
      return;
    }

    setIsUpdatingWord(true);
    try {
      const result: ApiResponse =
        (await PatchData(
          `/api/rooms/${roomCode}/rounds/players/${editingPlayerId}/word`,
          { word: editedWord },
        )) || API_ERROR_RESPONSE;

      if (!result || !result.success) {
        toast.error(result.message ?? "فشل تعديل الكلمة");
        return;
      }
      socket.emit("round:player-word-updated", roomCode, editingPlayerId);
      getPlayerWords();
      setEditingPlayerId(null);
      setEditedWord("");
    } catch {
      toast.error("حدث خطأ أثناء تعديل الكلمة");
    } finally {
      setIsUpdatingWord(false);
    }
  };

  const getPlayerCardUsage = (card: CardWithUsage, playerId: number) => {
    return (
      card.players.find((player) => player.userId === playerId)?.usedCount ?? 0
    );
  };

  useEffect(() => {
    const handleConnect = () => {
      socket.emit("join-room", roomCode);
    };

    const handleRoomMembersUpdated = () => {
      getRoomMembers();
    };

    const handleRoomMemberLeft = () => {
      getRoomMembers();
      getRoundMembers();
      getPlayerWords();
    };

    const handleRoundMembersUpdated = () => {
      getRoundMembers();
    };

    const handleRoundStarted = () => {
      getRoundData();
    };

    const handlePlayerWordUpdated = (playerEditedId: number) => {
      getPlayerWords(playerEditedId);
    };

    const handleCardUsed = (userId: number, cardId: string) => {
      const cardTitle =
        roomCardsRef.current.find((item) => item.cardId === cardId)?.title ||
        "؟";
      const playerName =
        roomMembersRef.current.find((item) => item.userId === userId)?.user
          .name || "؟";
      toast.info(`اللاعب ${playerName} استخدم الكرت '${cardTitle}'`);
      getRoomCards();
    };

    const handleRoomEnded = () => {
      if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
      toast.info("تم إنهاء الغرفة من قبل صاحبها");
      router.replace("/");
    };

    const handleRoundEnded = async () => {
      setRound((prev) => prev && { ...prev, status: RoundStatus.FINISHED });
      toast.info("انتهت الجولة، ستعود إلى الغرفة خلال 8 ثوانٍ");
      await getPlayerWords();

      if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
      redirectTimeoutRef.current = setTimeout(() => {
        router.replace(`/rooms/${roomCode.toLowerCase()}`);
      }, 8000);
    };

    socket.on("connect", handleConnect);
    socket.on("room:members-updated", handleRoomMembersUpdated);
    socket.on("room:member-left", handleRoomMemberLeft);
    socket.on("round:started", handleRoundStarted);
    socket.on("player:word-updated", handlePlayerWordUpdated);
    socket.on("card:used", handleCardUsed);
    socket.on("room:ended", handleRoomEnded);
    socket.on("round:ended", handleRoundEnded);

    if (socket.connected) {
      handleConnect();
    }

    getRoundData();

    return () => {
      socket.off("connect", handleConnect);
      socket.off("room:members-updated", handleRoomMembersUpdated);
      socket.off("room:member-left", handleRoomMemberLeft);
      socket.off("round:started", handleRoundStarted);
      socket.off("player:word-updated", handlePlayerWordUpdated);
      socket.off("card:used", handleCardUsed);
      socket.off("room:ended", handleRoomEnded);
      socket.off("round:ended", handleRoundEnded);
    };
  }, [roomCode]);

  useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
    };
  }, []);
  const [currentTurnPlayer, setCurrentTurnPlayer] = useState<Pick<
    User,
    "id" | "name"
  > | null>(null);

  useEffect(() => {
    const updateCurrentTurn = () => {
      const player1Id = roundMembers.find(
        (member) => member.type === RoundMemberType.PLAYER,
      )?.userId;

      const player2Id = roundMembers.find(
        (member) =>
          member.type === RoundMemberType.PLAYER && member.userId !== player1Id,
      )?.userId;

      const player1 = roomMembers.find((member) => member.userId === player1Id)
        ?.user.name;

      const player2 = roomMembers.find((member) => member.userId === player2Id)
        ?.user.name;

      if (!player1Id || !player2Id) {
        setCurrentTurnPlayer(null);
        return;
      }

      if (round) {
        const player = getCurrentTurnPlayer(round, [
          { id: player1Id, name: player1 || "Player 1" },
          { id: player2Id, name: player2 || "Player 2" },
        ]);

        setCurrentTurnPlayer(player);
      }
    };

    updateCurrentTurn();

    const interval = setInterval(updateCurrentTurn, 250);

    return () => clearInterval(interval);
  }, [
    round?.id,
    round?.status,
    round?.startedAt,
    round?.roundDuration,
    round?.turnDuration,
    roomMembers,
    roundMembers,
  ]);

  if (!round) {
    return (
      <LoadingSpinner
        title="جاري تحميل الجولة..."
        className={styles["round-loading"]}
      />
    );
  }

  return (
    <div className={styles["round-page"]}>
      <RoundHeader
        roomCode={roomCode}
        roundNumber={round.roundNumber}
        userId={userId}
        roundRule={roundRule}
        roundMembers={roundMembers}
        roomMembers={roomMembers}
      />

      <RoundProgress
        round={round}
        roundMembers={roundMembers}
        roomMembers={roomMembers}
        playerWords={playerWords}
        roundRule={roundRule}
        currentTurnPlayer={currentTurnPlayer}
        onEditPlayerWord={(playerId, word) => {
          setEditingPlayerId(playerId);
          setEditedWord(word);
        }}
      />

      <section className={styles["round-cards-section"]}>
        <div className={styles["section-header"]}>
          <h3>كروت اللعبة</h3>
          <span>{roomCards.length} كرت</span>
        </div>

        {roomCards.length === 0 ? (
          <p className={styles["empty-message"]}>لا توجد كروت متاحة.</p>
        ) : (
          <div className={styles["round-cards"]}>
            {roomCards.map((card) => {
              const usedCount = getPlayerCardUsage(card, userId);
              const isLimitReached = usedCount >= card.maxPerPlayer;
              const canUseCard =
                roundRule === "PLAYER" &&
                !isLimitReached &&
                round.status === RoundStatus.PLAYING;

              return (
                <div
                  key={card.cardId}
                  className={`${styles["round-card"]} ${
                    canUseCard ? styles["round-card-clickable"] : ""
                  } ${
                    roundRule === "PLAYER" && isLimitReached
                      ? styles["round-card-disabled"]
                      : ""
                  }`}
                  style={{ borderTopColor: card.color }}
                  onClick={() => {
                    if (canUseCard) {
                      setSelectedCard(card);
                    }
                  }}
                  role={canUseCard ? "button" : undefined}
                  tabIndex={canUseCard ? 0 : undefined}
                  onKeyDown={(event) => {
                    if (
                      canUseCard &&
                      (event.key === "Enter" || event.key === " ")
                    ) {
                      event.preventDefault();
                      setSelectedCard(card);
                    }
                  }}
                >
                  <div className={styles["round-card-header"]}>
                    <h4>{card.title}</h4>
                    {roundRule === "PLAYER" && (
                      <span
                        className={`${styles["card-usage-badge"]} ${
                          isLimitReached ? styles["card-usage-limit"] : ""
                        }`}
                      >
                        {usedCount} / {card.maxPerPlayer}
                      </span>
                    )}
                  </div>

                  <p className={styles["round-card-description"]}>
                    {card.description}
                  </p>

                  <div className={styles["card-players-usage"]}>
                    <h5>استخدام اللاعبين</h5>

                    {card.players.length === 0 ? (
                      <span className={styles["no-card-usage"]}>
                        لم يستخدمه أحد بعد
                      </span>
                    ) : (
                      card.players.map((usage) => {
                        const player = roomMembers.find(
                          (member) => member.userId === usage.userId,
                        );

                        return (
                          <div
                            key={usage.userId}
                            className={styles["card-player-usage"]}
                          >
                            <span>
                              {player?.user.name ?? `اللاعب ${usage.userId}`}
                            </span>
                            <span>{usage.usedCount} مرة</span>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {roundRule === "PLAYER" && (
                    <div className={styles["round-card-footer"]}>
                      {isLimitReached
                        ? "وصلت للحد الأقصى"
                        : "اضغط لاستخدام الكرت"}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {editingPlayerId !== null && (
        <form
          className={styles["edit-word-overlay"]}
          action={handleUpdatePlayerWord}
        >
          <div className={styles["edit-word-dialog"]}>
            <h3>تعديل كلمة اللاعب</h3>

            <p>
              اللاعب:{" "}
              {roomMembers.find((member) => member.userId === editingPlayerId)
                ?.user.name ?? `اللاعب ${editingPlayerId}`}
            </p>

            <input
              type="text"
              value={editedWord}
              onChange={(event) => setEditedWord(event.target.value)}
              placeholder="أدخل الكلمة الجديدة"
              autoFocus
              disabled={isUpdatingWord}
            />

            <div className={styles["edit-word-actions"]}>
              <ActionButton title="حفظ التعديل" />
              <button
                type="button"
                onClick={() => {
                  setEditingPlayerId(null);
                  setEditedWord("");
                }}
                disabled={isUpdatingWord}
              >
                إلغاء
              </button>
            </div>
          </div>
        </form>
      )}
      {selectedCard && (
        <ConfirmCardDialog
          card={selectedCard}
          onConfirm={() => handleUseCard(selectedCard)}
          onClose={() => setSelectedCard(undefined)}
        />
      )}
    </div>
  );
};

export default RoundPage;
