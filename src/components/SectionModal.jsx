import { motion, AnimatePresence } from 'framer-motion';
import SectionContent from './SectionContent';

const SectionModal = ({ activeSection, onClose }) => {
  return (
    <AnimatePresence>
      {activeSection && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100]"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center z-[101] pointer-events-none p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#1e1e24]/80 border border-[#ffb7b2]/20 shadow-[0_0_50px_rgba(255,183,178,0.15)] rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col pointer-events-auto overflow-hidden relative"
            >
              {/* Decorative top bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ffb7b2] via-[#f8e9a1] to-[#a1c4fd]" />

              {/* Header */}
              <div className="flex justify-between items-center p-5 mt-2 border-b border-white/5">
                <h2 className="text-2xl font-bold uppercase tracking-widest text-white/90">
                  {activeSection}
                </h2>
                <button
                  onClick={onClose}
                  className="text-white/50 hover:text-[#ffb7b2] transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Scrollable Content Area */}
              <div className="p-6 overflow-y-auto custom-scrollbar">
                <SectionContent activeSection={activeSection} />
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SectionModal;
