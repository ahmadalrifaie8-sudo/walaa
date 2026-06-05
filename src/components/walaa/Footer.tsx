import { Instagram, Twitter, Linkedin, Mail, Phone } from "lucide-react";
import { WALAA_LOGO_URL } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-14 mt-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <img src={WALAA_LOGO_URL} alt="WalaaPass" className="h-10 w-10 object-contain" />
              <div>
                <div className="text-base font-extrabold text-white">ولاء باس</div>
                <div className="text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)]">
                  WalaaPass
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[color:var(--muted-foreground)] max-w-md">
              منصة عربية لإصدار بطاقات الولاء والكوبونات والعضويات الرقمية داخل Apple Wallet وGoogle
              Wallet للمتاجر والعيادات والمطاعم في العراق ودول الخليج.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg glass text-white hover:bg-white/10"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-bold text-white">المنتج</div>
            <ul className="mt-3 space-y-2 text-sm text-[color:var(--muted-foreground)]">
              <li>
                <a href="#how" className="hover:text-white">
                  كيف يعمل
                </a>
              </li>
              <li>
                <a href="#builder" className="hover:text-white">
                  منشئ البطاقات
                </a>
              </li>
              <li>
                <a href="#dashboard" className="hover:text-white">
                  لوحة التحكم
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white">
                  الأسعار
                </a>
              </li>
              <li>
                <a href="/legal/privacy" className="hover:text-white">
                  الخصوصية
                </a>
              </li>
              <li>
                <a href="/legal/terms" className="hover:text-white">
                  الشروط
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-bold text-white">تواصل</div>
            <ul className="mt-3 space-y-2 text-sm text-[color:var(--muted-foreground)]">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> hello@walaapass.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> +964 000 000 0000
              </li>
              <li>بغداد · الرياض · دبي</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[color:var(--muted-foreground)]">
          <div>© {new Date().getFullYear()} WalaaPass · ولاء باس. جميع الحقوق محفوظة.</div>
          <div className="text-center md:text-end max-w-2xl">
            Apple Wallet وGoogle Wallet علامات تجارية مملوكة لأصحابها. ولاء باس يستخدمها كقنوات لحفظ
            البطاقات الرقمية ولا يدّعي ملكيتها.
          </div>
        </div>
      </div>
    </footer>
  );
}
