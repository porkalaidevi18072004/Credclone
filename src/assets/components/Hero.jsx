import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-6">

      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl font-bold leading-tight"
      >
        Rewards for paying <br /> credit card bills
      </motion.h1>

      <p className="mt-4 text-gray-400 text-lg">
        Join the members-only club
      </p>

    
      <button className="mt-6 px-6 py-3 rounded-full bg-white text-black 
  shadow-[0_0_20px_rgba(255,255,255,0.6)] 
  hover:shadow-[0_0_40px_rgba(255,255,255,1)] 
  transition duration-300">
  Get Started
</button>

    </section>
  );
}