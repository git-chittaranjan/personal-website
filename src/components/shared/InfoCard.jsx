import { motion } from 'framer-motion';

const InfoCard = ({ children }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            whileHover={{ scale: 1.03, boxShadow: '0px 10px 20px rgba(0,0,0,0.1)' }}
            className="bg-[#242e1c] shadow-md rounded-2xl p-6 border border-gray-600"
        >
            {children}
        </motion.div>
    );
};

export default InfoCard;
