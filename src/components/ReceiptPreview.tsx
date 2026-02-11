import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon, PrinterIcon, CrownIcon } from 'lucide-react';
import { Order, HotelSettings } from '../types';
interface ReceiptPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  settings: HotelSettings;
  isDark: boolean;
}
export function ReceiptPreview({
  isOpen,
  onClose,
  order,
  settings,
  isDark
}: ReceiptPreviewProps) {
  if (!isOpen || !order) return null;
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };
  return (
    <AnimatePresence>
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
        onClick={onClose}>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          exit={{
            opacity: 0,
            scale: 0.95
          }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-sm rounded-2xl overflow-hidden"
          style={{
            background: isDark ? '#0f172a' : '#ffffff'
          }}>

          {/* Header */}
          <div
            className="flex items-center justify-between p-4 border-b"
            style={{
              borderColor: isDark ? '#1e293b' : '#e2e8f0'
            }}>

            <h2
              className="text-lg font-semibold"
              style={{
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

              Receipt Preview
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-xl transition-colors"
              style={{
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#94a3b8' : '#64748b'
              }}>

              <XIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Receipt */}
          <div className="p-6 bg-white text-slate-900">
            {/* Hotel Header */}
            <div className="text-center mb-6 pb-6 border-b border-dashed border-slate-300">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="p-2 rounded-lg bg-amber-500">
                  <CrownIcon className="w-5 h-5 text-white" />
                </div>
              </div>
              <h1 className="text-xl font-bold">{settings.hotelName}</h1>
              <p className="text-sm text-slate-500">{settings.tagline}</p>
            </div>

            {/* Order Info */}
            <div className="mb-6 text-sm">
              <div className="flex justify-between mb-1">
                <span className="text-slate-500">Order #</span>
                <span className="font-medium">{order.orderNumber}</span>
              </div>
              <div className="flex justify-between mb-1">
                <span className="text-slate-500">Type</span>
                <span className="font-medium capitalize">
                  {order.type.replace('-', ' ')}
                </span>
              </div>
              {order.tableNumber &&
              <div className="flex justify-between mb-1">
                  <span className="text-slate-500">Table</span>
                  <span className="font-medium">{order.tableNumber}</span>
                </div>
              }
              {order.roomNumber &&
              <div className="flex justify-between mb-1">
                  <span className="text-slate-500">Room</span>
                  <span className="font-medium">{order.roomNumber}</span>
                </div>
              }
              <div className="flex justify-between">
                <span className="text-slate-500">Date</span>
                <span className="font-medium">
                  {formatDate(order.createdAt)}
                </span>
              </div>
            </div>

            {/* Items */}
            <div className="mb-6 pb-6 border-b border-dashed border-slate-300">
              <div className="text-xs uppercase tracking-wider text-slate-500 mb-3">
                Items
              </div>
              {order.items.map((item, index) =>
              <div key={index} className="flex justify-between mb-2 text-sm">
                  <div>
                    <span>{item.menuItem.name}</span>
                    <span className="text-slate-500 ml-2">
                      × {item.quantity}
                    </span>
                  </div>
                  <span>
                    ${(item.menuItem.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-2 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-slate-500">Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tax</span>
                <span>${order.tax.toFixed(2)}</span>
              </div>
              {order.serviceCharge > 0 &&
              <div className="flex justify-between">
                  <span className="text-slate-500">Service Charge</span>
                  <span>${order.serviceCharge.toFixed(2)}</span>
                </div>
              }
              {order.discount > 0 &&
              <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span>-${order.discount.toFixed(2)}</span>
                </div>
              }
              <div className="flex justify-between pt-3 border-t border-slate-200 text-lg font-bold">
                <span>Total</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Method */}
            {order.paymentMethod &&
            <div className="text-center text-sm text-slate-500 mb-6">
                Paid via{' '}
                {order.paymentMethod === 'digital-wallet' ?
              'Digital Wallet' :
              order.paymentMethod.charAt(0).toUpperCase() +
              order.paymentMethod.slice(1)}
              </div>
            }

            {/* Footer */}
            <div className="text-center pt-6 border-t border-dashed border-slate-300">
              <p className="text-sm font-medium">
                Thank you for dining with us!
              </p>
              <p className="text-xs text-slate-500 mt-1">
                We hope to see you again soon
              </p>
            </div>
          </div>

          {/* Actions */}
          <div
            className="p-4 border-t"
            style={{
              borderColor: isDark ? '#1e293b' : '#e2e8f0'
            }}>

            <motion.button
              whileTap={{
                scale: 0.97
              }}
              className="w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white">

              <PrinterIcon className="w-5 h-5" />
              Print Receipt
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>);

}