import { motion } from "framer-motion";

export default function SplitText({
  text,
  as = "span",
  className = "",
  delay = 0,
  wordClass = "",
}) {
  const words = text.split(" ");
  const Comp = motion[as] || motion.span;

  return (
    <Comp className={className}>
      {words.map((word, i) => (
        <span key={i} className="split-line mr-[0.28em]">
          <motion.span
            className={`inline-block ${wordClass}`}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * 0.045,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}
