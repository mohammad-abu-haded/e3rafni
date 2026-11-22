import Signup from "@/components/auth/signup/Signup";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "إنشاء حساب جديد",
  description:
    "صفحة إنشاء حساب جديد في اعرفني. أدخل بياناتك للانضمام إلى مجتمعنا واستمتع بتجربة اللعبة الاجتماعية الممتعة.",
};

const SignupPage = () => {
  return (
    <Suspense fallback={<div>جاري التحميل...</div>}>
      <Signup />
    </Suspense>
  );
};

export default SignupPage;
