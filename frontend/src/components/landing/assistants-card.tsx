"use client";
import { FC } from "react";
import { Instagram, Github, Linkedin } from "lucide-react";
import Image from "next/image";

export interface Assistant {
  id: number;
  code: string;
  name: string;
  role: string;
  category: "core" | "practicum" | "research" | "public-relations";
  image: string; // foto orang
  socials: {
    instagram?: string;
    github?: string;
    linkedin?: string;
  };
}

interface AssistantCardProps {
  assistant: Assistant;
}

export const AssistantCard: FC<AssistantCardProps> = ({ assistant }) => {
  return (
    <div className="relative mx-auto mt-10 flex h-[260px] w-full max-w-[450px] items-end md:mt-8">
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30">
        <Image
          src="/SEA/images/Logo-kaca.png"
          alt="Logo"
          width={200}
          height={200}
          className="h-54 pointer-events-none w-60 -translate-x-8 -translate-y-8 transform items-center justify-center"
        />
      </div>

      <div className="relative z-10 flex w-[65%] flex-col justify-between rounded-l-2xl bg-white px-6 py-2 shadow-md">
        <div className="text-left">
          <h3 className="bg-gradient-to-r from-[#00CB2F] to-[#5972C3] bg-clip-text text-2xl font-bold text-transparent">
            {assistant.code}
          </h3>
          <p className="w-[70%] break-words bg-[linear-gradient(to_right,#00CB2F_10%,#5972C3_40%)] bg-clip-text text-lg font-semibold text-transparent">
            {assistant.name}
          </p>
          <p className="text-md bg-[linear-gradient(to_right,#00CB2F_10%,#5972C3_50%)] bg-clip-text font-light text-transparent">
            {assistant.role}
          </p>
        </div>

        <div className="mt-3 flex justify-center space-x-4 text-gray-900">
          {assistant.socials.instagram && (
            <a
              href={assistant.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500"
            >
              <Instagram size={20} />
            </a>
          )}
          {assistant.socials.github && (
            <a
              href={assistant.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-500"
            >
              <Github size={20} />
            </a>
          )}
          {assistant.socials.linkedin && (
            <a
              href={assistant.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600"
            >
              <Linkedin size={20} />
            </a>
          )}
        </div>
      </div>

      {/* Foto Asisten */}
      <div className="pointer-events-none absolute bottom-[-5px] right-[-60px] z-20 overflow-hidden md:bottom-0 md:right-[-30px]">
        <Image
          src={assistant.image}
          alt={assistant.name}
          width={260}
          height={260}
          className="h-[260px] object-contain object-right"
        />
      </div>
    </div>
  );
};
