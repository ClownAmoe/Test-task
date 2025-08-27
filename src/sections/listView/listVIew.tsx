"use client";

import { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

import { Button } from "@/components/button/button";
import { ModalWindow } from "@/components/modalWindow/modalWindow";

export const ListView = () => {
  const [show, setShow] = useState<boolean>(false);

  return (
    <div className="mt-10 w-full">
      <AnimatePresence>
        {show && (
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          >
            <ModalWindow close={() => setShow(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-64 h-10 ml-10">
        <Button type={"submit"} variation={"add"} click={() => setShow(!show)}>
          Add product
        </Button>
      </div>
    </div>
  );
};
