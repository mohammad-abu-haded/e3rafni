
import { Suspense } from "react";
import type { Metadata } from "next";
import ForgotPassword from "@/components/ForgotPassword/ForgotPassword";

export const metadata: Metadata = {
  title: "استعادة كلمة المرور",
  description: "استعد الوصول إلى حسابك في اعرفني من خلال خطوات بسيطة وآمنة.",
  robots: {
    index: false,
    follow: false,
  },
};

const Page = () => {
  return (
    <Suspense fallback={null}>
      <ForgotPassword />
    </Suspense>
  );
};

export default Page;
