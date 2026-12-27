"use client";
import React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalTrigger,
} from "./animated-modal"; // Ensure animated-modal is correctly implemented
import Image from "next/image";
import { motion } from "framer-motion";

export default function Certificate() {
  const images = [
    {
      id: 1,
      img: "https://ik.imagekit.io/abpj7jifz/certificate.png?updatedAt=1739537899172",
    },
  ];

  return (
    <div className="pt-6 flex items-center justify-center">
      <Modal>
        <ModalTrigger className="flex justify-center group/modal-btn">
          <span className="group-hover/modal-btn:translate-x-40 text-center transition duration-500 text-sm md:text-base">
            Certificate 📃
          </span>
          <span aria-hidden="true" className="planeIcon -translate-x-40 group-hover/modal-btn:translate-x-0 flex items-center justify-center absolute inset-0 transition duration-500 text-white z-20">
            🧑‍🎓👨‍🎓
          </span>
        </ModalTrigger>
        <ModalBody ariaLabel="Frontend Web Development with React certificate">
          <ModalContent>
            <h3 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-8">
              Frontend {" "}
              <span className="glass-surface rounded-md px-1 py-0.5">
               Web
              </span>{" "}
              Development With{" "}
              <span className="glass-surface rounded-md px-1 py-0.5">
                React
              </span>{" "}
            </h3>
            <div className="flex justify-center items-center">
              {images.map((image, idx) => (
                <motion.div
                  key={image.id}
                  whileHover={{
                    scale: 1.1,
                    rotate: 0,
                    zIndex: 100,
                  }}
                  whileTap={{
                    scale: 1.1,
                    rotate: 0,
                    zIndex: 100,
                  }}
                  className="glass-surface rounded-lg mt-4 p-0.5 flex-shrink-0 overflow-hidden"
                >
                  <Image
                    src={image.img} // Correctly reference the image URL
                    alt="Certificate for Frontend Web Development with React"
                    width={700}
                    height={800}
                    sizes="(min-width: 768px) 512px, 100vw"
                    className="rounded-lg w-full md:w-[32rem] h-72 md:h-[32rem] object-contain"
                  />
                </motion.div>
              ))}
            </div>
            <ul className="py-6 flex flex-wrap gap-x-2 gap-y-6 items-start justify-start max-w-full mx-auto">
              <li>
                Front-end{" "}
                <span className="font-bold text-purple">
                  (HTML, CSS, React.js, Tailwind CSS)
                </span>{" "}
                with a strong background in building scalable web applications
              </li>
              <li>
                Demonstrated ability to manage and deliver projects{" "}
                <span className="font-bold text-purple">efficiently</span>, from
                initial planning and design to final deployment and maintenance.
              </li>
              <li>
                Committed to{" "}
                <span className="font-bold text-purple">staying updated</span>{" "}
                with the{" "}
                <span className="font-bold text-purple">
                  latest industry trends and technologies
                </span>
                , continuously enhancing skills to provide innovative solutions
              </li>
            </ul>
          </ModalContent>
        </ModalBody>
      </Modal>
    </div>
  );
}
