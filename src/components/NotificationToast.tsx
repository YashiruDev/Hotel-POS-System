import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon, BellIcon, CheckCircleIcon } from 'lucide-react';
export interface Notification {
  id: string;
  type: 'new-order' | 'order-ready';
  orderNumber: number;
  message: string;
}
interface NotificationToastProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
}
export function NotificationToast({
  notifications,
  onDismiss
}: NotificationToastProps) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3">
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) =>
        <motion.div
          key={notification.id}
          initial={{
            opacity: 0,
            x: 100,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1
          }}
          exit={{
            opacity: 0,
            x: 100,
            scale: 0.95
          }}
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 300
          }}
          className="glass-card rounded-xl p-4 pr-10 min-w-[280px] max-w-[360px] shadow-xl relative">

            <div className="flex items-start gap-3">
              <div
              className={`p-2 rounded-lg ${notification.type === 'new-order' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'}`}>

                {notification.type === 'new-order' ?
              <BellIcon className="w-5 h-5" /> :

              <CheckCircleIcon className="w-5 h-5" />
              }
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-100 dark:text-slate-100 light:text-slate-800">
                  Order #{notification.orderNumber}
                </p>
                <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mt-0.5">
                  {notification.message}
                </p>
              </div>
            </div>
            <button
            onClick={() => onDismiss(notification.id)}
            className="absolute top-3 right-3 p-1 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-700/50 transition-colors"
            aria-label="Dismiss notification">

              <XIcon className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>);

}