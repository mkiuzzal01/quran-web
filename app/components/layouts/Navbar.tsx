"use client";
import Link from "next/link";
import Container from "../shared/Container";
import { Menu, Share2, Globe } from "lucide-react";
import Sidebar from "./SaidBar";
import { toggleSettings } from "@/app/redux/slice/ui.slice";
import { useAppDispatch, useAppSelector } from "@/app/redux/hooks";
import logo from "@/public/img/quran-logo.jpg"
import Image from "next/image";
import ShareButton from "../shared/ShareButton";

export default function Navbar() {
  const { settingsOpen } = useAppSelector(state => state.ui);
  const dispatch = useAppDispatch();

  return (
    <>
      <header className="sticky top-0 z-50 h-20 bg-surface flex items-center">

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.35), transparent)" }}
        />

        <Container className="flex items-center w-full gap-3">

          {/* MENU BUTTON */}
          <button
            onClick={() => dispatch(toggleSettings())}
            className={`icon-btn lg:hidden shrink-0 transition-colors ${settingsOpen
              ? "border-[rgba(77,184,145,0.4)] text-primary bg-[rgba(77,184,145,0.1)]"
              : ""
              }`}
          >
            <Menu className="w-5 h-5" />
          </button>


        </Container>
      </header>
    </>
  );
}
