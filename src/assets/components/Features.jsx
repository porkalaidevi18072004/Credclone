import { motion } from "framer-motion";

const features = [
  "Credit Card Payments",
  "Rewards",
  "Credit Score",
  "UPI Payments",
  "CRED Coins",
  "Cashback"
];

export default function Features() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">

      <h2 className="text-3xl font-bold text-center mb-10">
        Features
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

        {features.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-gray-900 rounded-xl shadow-lg text-center"
          >
            <h3 className="text-lg font-semibold">{item}</h3>
          </motion.div>
        ))}

      </div>

    </section>
  );
}