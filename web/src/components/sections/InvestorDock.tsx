"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import LeadForm from "./LeadForm";

export default function InvestorDock() {
  const [visible, setVisible] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && dialog.current?.open) {
        event.preventDefault();
        dialog.current.close();
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", closeOnEscape);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("keydown", closeOnEscape); };
  }, []);
  return <>
    <div className={`investor-dock ${visible ? "is-visible" : ""}`} inert={!visible}>
      <span>SHINEC GIA LAI <b> / </b> ĐỒNG HÀNH CÙNG NHÀ ĐẦU TƯ</span>
      <a href="#quy-hoach">Mặt bằng</a><a href="#ha-tang">Hạ tầng</a>
      <button onClick={() => dialog.current?.showModal()}>Đăng ký khảo sát <ArrowUpRight size={16} /></button>
    </div>
    <dialog ref={dialog} className="visit-dialog" aria-labelledby="visit-title">
      <button className="dialog-close" onClick={() => dialog.current?.close()} aria-label="Đóng"><X /></button>
      <span className="section-kicker">Kết nối cùng Shinec</span>
      <h2 id="visit-title">Hẹn một chuyến<br />khảo sát thực địa.</h2>
      <p>Để lại thông tin, đội ngũ Shinec Gia Lai sẽ liên hệ với bạn.</p>
      <LeadForm visit />
    </dialog>
  </>;
}
