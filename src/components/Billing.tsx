import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BanknoteIcon,
  CreditCardIcon,
  SmartphoneIcon,
  CheckIcon,
  ReceiptIcon } from
'lucide-react';
import { Order, PaymentMethod } from '../types';
interface BillingProps {
  orders: Order[];
  isDark: boolean;
  taxRate: number;
  serviceChargeRate: number;
  onProcessPayment: (orderId: string, paymentMethod: PaymentMethod) => void;
  onShowReceipt: (order: Order) => void;
}
const paymentMethods: {
  id: PaymentMethod;
  label: string;
  icon: React.ElementType;
}[] = [
{
  id: 'cash',
  label: 'Cash',
  icon: BanknoteIcon
},
{
  id: 'card',
  label: 'Credit Card',
  icon: CreditCardIcon
},
{
  id: 'digital-wallet',
  label: 'Digital Wallet',
  icon: SmartphoneIcon
}];

export function Billing({
  orders,
  isDark,
  taxRate,
  serviceChargeRate,
  onProcessPayment,
  onShowReceipt
}: BillingProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('cash');
  const [discount, setDiscount] = useState('');
  const [discountType, setDiscountType] = useState<'$' | '%'>('$');
  const billableOrders = orders.filter((o) =>
  ['served', 'ready'].includes(o.status)
  );
  const selectedOrder = orders.find((o) => o.id === selectedOrderId);
  const calculateTotals = () => {
    if (!selectedOrder)
    return {
      subtotal: 0,
      tax: 0,
      serviceCharge: 0,
      discountAmount: 0,
      total: 0
    };
    const subtotal = selectedOrder.items.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );
    const tax = subtotal * (taxRate / 100);
    const serviceCharge =
    selectedOrder.type !== 'takeaway' ?
    subtotal * (serviceChargeRate / 100) :
    0;
    let discountAmount = 0;
    if (discount) {
      if (discountType === '$') {
        discountAmount = parseFloat(discount);
      } else {
        discountAmount = subtotal * (parseFloat(discount) / 100);
      }
    }
    const total = subtotal + tax + serviceCharge - discountAmount;
    return {
      subtotal,
      tax,
      serviceCharge,
      discountAmount,
      total: Math.max(0, total)
    };
  };
  const totals = calculateTotals();
  const handleProcessPayment = () => {
    if (!selectedOrderId) return;
    onProcessPayment(selectedOrderId, selectedPayment);
    setSelectedOrderId(null);
    setDiscount('');
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="p-6">

      <h1
        className="text-2xl font-bold mb-6"
        style={{
          color: isDark ? '#f8fafc' : '#0f172a'
        }}>

        Billing & Payments
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders List */}
        <div className="glass-card rounded-2xl p-6">
          <h2
            className="text-lg font-semibold mb-4"
            style={{
              color: isDark ? '#f8fafc' : '#0f172a'
            }}>

            Ready for Billing ({billableOrders.length})
          </h2>

          {billableOrders.length === 0 ?
          <div className="text-center py-12">
              <ReceiptIcon
              className="w-12 h-12 mx-auto mb-4"
              style={{
                color: isDark ? '#64748b' : '#94a3b8'
              }} />

              <p
              style={{
                color: isDark ? '#64748b' : '#94a3b8'
              }}>

                No orders ready for billing
              </p>
            </div> :

          <div className="space-y-3">
              {billableOrders.map((order) =>
            <motion.button
              key={order.id}
              whileTap={{
                scale: 0.98
              }}
              onClick={() => setSelectedOrderId(order.id)}
              className={`w-full p-4 rounded-xl text-left transition-all ${selectedOrderId === order.id ? 'ring-2 ring-amber-500' : ''}`}
              style={{
                background:
                selectedOrderId === order.id ?
                isDark ?
                'rgba(251, 191, 36, 0.1)' :
                'rgba(217, 119, 6, 0.1)' :
                isDark ?
                '#1e293b' :
                '#f1f5f9'
              }}>

                  <div className="flex items-center justify-between mb-2">
                    <span
                  className="font-bold"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                      #{order.orderNumber}
                    </span>
                    <span
                  className={`px-2 py-0.5 rounded-lg text-xs font-medium ${order.status === 'ready' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-teal-500/20 text-teal-400'}`}>

                      {order.status.charAt(0).toUpperCase() +
                  order.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span
                  style={{
                    color: isDark ? '#64748b' : '#94a3b8'
                  }}>

                      {order.tableNumber ?
                  `Table ${order.tableNumber}` :
                  order.roomNumber ?
                  `Room ${order.roomNumber}` :
                  'Takeaway'}
                      {' • '}
                      {order.items.reduce((sum, i) => sum + i.quantity, 0)}{' '}
                      items
                    </span>
                    <span
                  className="font-semibold"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                      ${order.total.toFixed(2)}
                    </span>
                  </div>
                </motion.button>
            )}
            </div>
          }
        </div>

        {/* Billing Details */}
        <div className="glass-card rounded-2xl p-6">
          {!selectedOrder ?
          <div className="h-full flex items-center justify-center text-center">
              <div>
                <ReceiptIcon
                className="w-16 h-16 mx-auto mb-4"
                style={{
                  color: isDark ? '#334155' : '#e2e8f0'
                }} />

                <p
                style={{
                  color: isDark ? '#64748b' : '#94a3b8'
                }}>

                  Select an order to process payment
                </p>
              </div>
            </div> :

          <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2
                className="text-lg font-semibold"
                style={{
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                  Order #{selectedOrder.orderNumber}
                </h2>
                <button
                onClick={() => onShowReceipt(selectedOrder)}
                className="text-amber-500 hover:text-amber-400 text-sm font-medium">

                  Preview Receipt
                </button>
              </div>

              {/* Line Items */}
              <div className="space-y-3">
                {selectedOrder.items.map((item, index) =>
              <div
                key={index}
                className="flex items-center justify-between">

                    <div>
                      <span
                    style={{
                      color: isDark ? '#f8fafc' : '#0f172a'
                    }}>

                        {item.menuItem.name}
                      </span>
                      <span
                    className="text-sm ml-2"
                    style={{
                      color: isDark ? '#64748b' : '#94a3b8'
                    }}>

                        × {item.quantity}
                      </span>
                    </div>
                    <span
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                      ${(item.menuItem.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
              )}
              </div>

              <div
              className="border-t pt-4 space-y-3"
              style={{
                borderColor: isDark ? '#334155' : '#e2e8f0'
              }}>

                <div
                className="flex justify-between"
                style={{
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                  <span>Subtotal</span>
                  <span>${totals.subtotal.toFixed(2)}</span>
                </div>
                <div
                className="flex justify-between"
                style={{
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                  <span>Tax ({taxRate}%)</span>
                  <span>${totals.tax.toFixed(2)}</span>
                </div>
                {selectedOrder.type !== 'takeaway' &&
              <div
                className="flex justify-between"
                style={{
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                    <span>Service Charge ({serviceChargeRate}%)</span>
                    <span>${totals.serviceCharge.toFixed(2)}</span>
                  </div>
              }

                {/* Discount Input */}
                <div className="flex items-center gap-2">
                  <span
                  style={{
                    color: isDark ? '#94a3b8' : '#64748b'
                  }}>

                    Discount
                  </span>
                  <div className="flex-1 flex items-center gap-2">
                    <div
                    className="flex rounded-lg overflow-hidden"
                    style={{
                      border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                    }}>

                      <button
                      onClick={() => setDiscountType('$')}
                      className={`px-3 py-1.5 text-sm font-medium ${discountType === '$' ? 'bg-amber-500 text-white' : ''}`}
                      style={{
                        background:
                        discountType === '$' ?
                        undefined :
                        isDark ?
                        '#1e293b' :
                        '#f1f5f9',
                        color:
                        discountType === '$' ?
                        undefined :
                        isDark ?
                        '#94a3b8' :
                        '#64748b'
                      }}>

                        $
                      </button>
                      <button
                      onClick={() => setDiscountType('%')}
                      className={`px-3 py-1.5 text-sm font-medium ${discountType === '%' ? 'bg-amber-500 text-white' : ''}`}
                      style={{
                        background:
                        discountType === '%' ?
                        undefined :
                        isDark ?
                        '#1e293b' :
                        '#f1f5f9',
                        color:
                        discountType === '%' ?
                        undefined :
                        isDark ?
                        '#94a3b8' :
                        '#64748b'
                      }}>

                        %
                      </button>
                    </div>
                    <input
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    placeholder="0"
                    className="w-24 px-3 py-1.5 rounded-lg text-right focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    style={{
                      background: isDark ? '#1e293b' : '#f1f5f9',
                      color: isDark ? '#f8fafc' : '#0f172a',
                      border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                    }} />

                  </div>
                  {totals.discountAmount > 0 &&
                <span className="text-emerald-400">
                      -${totals.discountAmount.toFixed(2)}
                    </span>
                }
                </div>

                <div
                className="flex justify-between pt-3 border-t"
                style={{
                  borderColor: isDark ? '#334155' : '#e2e8f0'
                }}>

                  <span
                  className="text-lg font-semibold"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Total
                  </span>
                  <span className="text-2xl font-bold text-amber-500">
                    ${totals.total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <h3
                className="text-sm font-medium mb-3"
                style={{
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                  Payment Method
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  const isSelected = selectedPayment === method.id;
                  return (
                    <motion.button
                      key={method.id}
                      whileTap={{
                        scale: 0.97
                      }}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`p-4 rounded-xl text-center transition-all ${isSelected ? 'ring-2 ring-amber-500' : ''}`}
                      style={{
                        background: isSelected ?
                        isDark ?
                        'rgba(251, 191, 36, 0.1)' :
                        'rgba(217, 119, 6, 0.1)' :
                        isDark ?
                        '#1e293b' :
                        '#f1f5f9'
                      }}>

                        <Icon
                        className={`w-6 h-6 mx-auto mb-2 ${isSelected ? 'text-amber-500' : ''}`}
                        style={{
                          color: isSelected ?
                          undefined :
                          isDark ?
                          '#94a3b8' :
                          '#64748b'
                        }} />

                        <span
                        className={`text-sm font-medium ${isSelected ? 'text-amber-500' : ''}`}
                        style={{
                          color: isSelected ?
                          undefined :
                          isDark ?
                          '#94a3b8' :
                          '#64748b'
                        }}>

                          {method.label}
                        </span>
                      </motion.button>);

                })}
                </div>
              </div>

              {/* Process Button */}
              <motion.button
              whileTap={{
                scale: 0.97
              }}
              onClick={handleProcessPayment}
              className="w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white">

                <CheckIcon className="w-5 h-5" />
                Process Payment
              </motion.button>
            </div>
          }
        </div>
      </div>
    </motion.div>);

}