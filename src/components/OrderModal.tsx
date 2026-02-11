import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  XIcon,
  UtensilsCrossedIcon,
  BedDoubleIcon,
  PackageIcon,
  MinusIcon,
  PlusIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  Loader2Icon } from
'lucide-react';
import { MenuItem, OrderType, Category, OrderItem } from '../types';
interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
  isDark: boolean;
  onCreateOrder: (order: {
    type: OrderType;
    tableNumber?: number;
    roomNumber?: string;
    items: OrderItem[];
  }) => void;
}
const categories: Category[] = [
'Starters',
'Main Course',
'Desserts',
'Drinks',
'Specials'];

export function OrderModal({
  isOpen,
  onClose,
  menuItems,
  isDark,
  onCreateOrder
}: OrderModalProps) {
  const [step, setStep] = useState(1);
  const [orderType, setOrderType] = useState<OrderType | null>(null);
  const [tableNumber, setTableNumber] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Starters');
  const [cart, setCart] = useState<Map<string, number>>(new Map());
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const resetForm = () => {
    setStep(1);
    setOrderType(null);
    setTableNumber('');
    setRoomNumber('');
    setSelectedCategory('Starters');
    setCart(new Map());
    setSpecialInstructions('');
    setIsSubmitting(false);
  };
  const handleClose = () => {
    resetForm();
    onClose();
  };
  const addToCart = (itemId: string) => {
    setCart((prev) => {
      const newCart = new Map(prev);
      newCart.set(itemId, (prev.get(itemId) || 0) + 1);
      return newCart;
    });
  };
  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const newCart = new Map(prev);
      const current = prev.get(itemId) || 0;
      if (current <= 1) {
        newCart.delete(itemId);
      } else {
        newCart.set(itemId, current - 1);
      }
      return newCart;
    });
  };
  const getCartItems = (): OrderItem[] => {
    return Array.from(cart.entries()).
    map(([itemId, quantity]) => ({
      menuItem: menuItems.find((m) => m.id === itemId)!,
      quantity,
      specialInstructions: specialInstructions || undefined
    })).
    filter((item) => item.menuItem);
  };
  const getSubtotal = () => {
    return getCartItems().reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );
  };
  const getTotalItems = () => {
    return Array.from(cart.values()).reduce((sum, qty) => sum + qty, 0);
  };
  const handleSubmit = async () => {
    if (!orderType || cart.size === 0) return;
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    onCreateOrder({
      type: orderType,
      tableNumber: tableNumber ? parseInt(tableNumber) : undefined,
      roomNumber: roomNumber || undefined,
      items: getCartItems()
    });
    handleClose();
  };
  const canProceedStep1 =
  orderType && (
  orderType === 'dine-in' && tableNumber ||
  orderType === 'room-service' && roomNumber ||
  orderType === 'takeaway');
  const canProceedStep2 = cart.size > 0;
  const filteredItems = menuItems.filter(
    (item) => item.category === selectedCategory && item.available
  );
  if (!isOpen) return null;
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
        onClick={handleClose}>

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
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 300
          }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl"
          style={{
            background: isDark ? '#0f172a' : '#ffffff'
          }}>

          {/* Header */}
          <div
            className="flex items-center justify-between p-6 border-b"
            style={{
              borderColor: isDark ? '#1e293b' : '#e2e8f0'
            }}>

            <div className="flex items-center gap-4">
              {step > 1 &&
              <button
                onClick={() => setStep(step - 1)}
                className="p-2 rounded-xl transition-colors"
                style={{
                  background: isDark ? '#1e293b' : '#f1f5f9',
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                  <ArrowLeftIcon className="w-5 h-5" />
                </button>
              }
              <div>
                <h2
                  className="text-xl font-bold"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                  New Order
                </h2>
                <p
                  style={{
                    color: isDark ? '#64748b' : '#94a3b8'
                  }}>

                  Step {step} of 3
                </p>
              </div>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((s) =>
              <div
                key={s}
                className={`w-8 h-1 rounded-full transition-colors ${s <= step ? 'bg-amber-500' : isDark ? 'bg-slate-700' : 'bg-slate-200'}`} />

              )}
            </div>

            <button
              onClick={handleClose}
              className="p-2 rounded-xl transition-colors"
              style={{
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#94a3b8' : '#64748b'
              }}>

              <XIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div
            className="p-6 overflow-y-auto"
            style={{
              maxHeight: 'calc(90vh - 180px)'
            }}>

            <AnimatePresence mode="wait">
              {/* Step 1: Order Type */}
              {step === 1 &&
              <motion.div
                key="step1"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-6">

                  <h3
                  className="text-lg font-semibold"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Select Order Type
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                  {
                    type: 'dine-in' as OrderType,
                    label: 'Dine In',
                    icon: UtensilsCrossedIcon,
                    desc: 'Restaurant table service'
                  },
                  {
                    type: 'room-service' as OrderType,
                    label: 'Room Service',
                    icon: BedDoubleIcon,
                    desc: 'Delivery to guest room'
                  },
                  {
                    type: 'takeaway' as OrderType,
                    label: 'Takeaway',
                    icon: PackageIcon,
                    desc: 'Pickup at counter'
                  }].
                  map((option) => {
                    const Icon = option.icon;
                    const isSelected = orderType === option.type;
                    return (
                      <motion.button
                        key={option.type}
                        whileTap={{
                          scale: 0.97
                        }}
                        onClick={() => setOrderType(option.type)}
                        className={`p-6 rounded-2xl text-left transition-all ${isSelected ? 'ring-2 ring-amber-500' : ''}`}
                        style={{
                          background: isSelected ?
                          isDark ?
                          'rgba(251, 191, 36, 0.1)' :
                          'rgba(217, 119, 6, 0.1)' :
                          isDark ?
                          '#1e293b' :
                          '#f1f5f9'
                        }}>

                          <div
                          className={`p-3 rounded-xl w-fit mb-4 ${isSelected ? 'bg-amber-500/20 text-amber-400' : ''}`}
                          style={{
                            background: isSelected ?
                            undefined :
                            isDark ?
                            '#334155' :
                            '#e2e8f0',
                            color: isSelected ?
                            undefined :
                            isDark ?
                            '#94a3b8' :
                            '#64748b'
                          }}>

                            <Icon className="w-6 h-6" />
                          </div>
                          <h4
                          className="font-semibold mb-1"
                          style={{
                            color: isDark ? '#f8fafc' : '#0f172a'
                          }}>

                            {option.label}
                          </h4>
                          <p
                          className="text-sm"
                          style={{
                            color: isDark ? '#64748b' : '#94a3b8'
                          }}>

                            {option.desc}
                          </p>
                        </motion.button>);

                  })}
                  </div>

                  {/* Location Input */}
                  {orderType === 'dine-in' &&
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}>

                      <label
                    className="block text-sm font-medium mb-2"
                    style={{
                      color: isDark ? '#f8fafc' : '#0f172a'
                    }}>

                        Table Number
                      </label>
                      <input
                    type="number"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    placeholder="Enter table number"
                    className="w-full px-4 py-3 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    style={{
                      background: isDark ? '#1e293b' : '#f1f5f9',
                      color: isDark ? '#f8fafc' : '#0f172a',
                      border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                    }} />

                    </motion.div>
                }

                  {orderType === 'room-service' &&
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}>

                      <label
                    className="block text-sm font-medium mb-2"
                    style={{
                      color: isDark ? '#f8fafc' : '#0f172a'
                    }}>

                        Room Number
                      </label>
                      <input
                    type="text"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    placeholder="Enter room number (e.g., 405)"
                    className="w-full px-4 py-3 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    style={{
                      background: isDark ? '#1e293b' : '#f1f5f9',
                      color: isDark ? '#f8fafc' : '#0f172a',
                      border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                    }} />

                    </motion.div>
                }
                </motion.div>
              }

              {/* Step 2: Menu Selection */}
              {step === 2 &&
              <motion.div
                key="step2"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-6">

                  {/* Category Tabs */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2">
                    {categories.map((category) =>
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors`}
                    style={{
                      color:
                      selectedCategory === category ?
                      isDark ?
                      '#fbbf24' :
                      '#d97706' :
                      isDark ?
                      '#94a3b8' :
                      '#64748b'
                    }}>

                        {selectedCategory === category &&
                    <motion.div
                      layoutId="activeCategory"
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background: isDark ?
                        'rgba(251, 191, 36, 0.1)' :
                        'rgba(217, 119, 6, 0.1)'
                      }}
                      transition={{
                        type: 'spring',
                        damping: 30,
                        stiffness: 400
                      }} />

                    }
                        <span className="relative z-10">{category}</span>
                      </button>
                  )}
                  </div>

                  {/* Menu Items Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredItems.map((item) => {
                    const quantity = cart.get(item.id) || 0;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl overflow-hidden"
                        style={{
                          background: isDark ? '#1e293b' : '#f1f5f9',
                          border:
                          quantity > 0 ?
                          '2px solid #f59e0b' :
                          `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                        }}>

                          <div
                          className="h-32 bg-cover bg-center"
                          style={{
                            backgroundImage: `url(${item.imageUrl})`
                          }} />

                          <div className="p-4">
                            <h4
                            className="font-semibold mb-1 line-clamp-1"
                            style={{
                              color: isDark ? '#f8fafc' : '#0f172a'
                            }}>

                              {item.name}
                            </h4>
                            <p
                            className="text-sm mb-3 line-clamp-2"
                            style={{
                              color: isDark ? '#64748b' : '#94a3b8'
                            }}>

                              {item.description}
                            </p>
                            <div className="flex items-center justify-between">
                              <span
                              className="text-lg font-bold"
                              style={{
                                color: isDark ? '#f8fafc' : '#0f172a'
                              }}>

                                ${item.price.toFixed(2)}
                              </span>

                              {quantity > 0 ?
                            <div className="flex items-center gap-2">
                                  <motion.button
                                whileTap={{
                                  scale: 0.9
                                }}
                                onClick={() => removeFromCart(item.id)}
                                className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">

                                    <MinusIcon className="w-4 h-4" />
                                  </motion.button>
                                  <span
                                className="w-8 text-center font-semibold"
                                style={{
                                  color: isDark ? '#f8fafc' : '#0f172a'
                                }}>

                                    {quantity}
                                  </span>
                                  <motion.button
                                whileTap={{
                                  scale: 0.9
                                }}
                                onClick={() => addToCart(item.id)}
                                className="p-1.5 rounded-lg bg-amber-500 text-white">

                                    <PlusIcon className="w-4 h-4" />
                                  </motion.button>
                                </div> :

                            <motion.button
                              whileTap={{
                                scale: 0.95
                              }}
                              onClick={() => addToCart(item.id)}
                              className="px-4 py-2 rounded-lg text-sm font-medium bg-amber-500 text-white">

                                  Add
                                </motion.button>
                            }
                            </div>
                          </div>
                        </div>);

                  })}
                  </div>

                  {/* Cart Summary */}
                  {cart.size > 0 &&
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  className="glass-card rounded-xl p-4 flex items-center justify-between">

                      <div>
                        <p
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }}>

                          {getTotalItems()} items selected
                        </p>
                        <p
                      className="text-xl font-bold"
                      style={{
                        color: isDark ? '#f8fafc' : '#0f172a'
                      }}>

                          ${getSubtotal().toFixed(2)}
                        </p>
                      </div>
                    </motion.div>
                }
                </motion.div>
              }

              {/* Step 3: Review */}
              {step === 3 &&
              <motion.div
                key="step3"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-6">

                  <h3
                  className="text-lg font-semibold"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Review Order
                  </h3>

                  {/* Order Info */}
                  <div
                  className="rounded-xl p-4"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9'
                  }}>

                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400">
                        {orderType === 'dine-in' &&
                      <UtensilsCrossedIcon className="w-5 h-5" />
                      }
                        {orderType === 'room-service' &&
                      <BedDoubleIcon className="w-5 h-5" />
                      }
                        {orderType === 'takeaway' &&
                      <PackageIcon className="w-5 h-5" />
                      }
                      </div>
                      <div>
                        <p
                        className="font-semibold capitalize"
                        style={{
                          color: isDark ? '#f8fafc' : '#0f172a'
                        }}>

                          {orderType?.replace('-', ' ')}
                        </p>
                        <p
                        style={{
                          color: isDark ? '#64748b' : '#94a3b8'
                        }}>

                          {tableNumber && `Table ${tableNumber}`}
                          {roomNumber && `Room ${roomNumber}`}
                          {!tableNumber && !roomNumber && 'Pickup at counter'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-3">
                    {getCartItems().map((item) =>
                  <div
                    key={item.menuItem.id}
                    className="flex items-center justify-between p-3 rounded-xl"
                    style={{
                      background: isDark ? '#1e293b' : '#f1f5f9'
                    }}>

                        <div className="flex items-center gap-3">
                          <div
                        className="w-12 h-12 rounded-lg bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${item.menuItem.imageUrl})`
                        }} />

                          <div>
                            <p
                          className="font-medium"
                          style={{
                            color: isDark ? '#f8fafc' : '#0f172a'
                          }}>

                              {item.menuItem.name}
                            </p>
                            <p
                          style={{
                            color: isDark ? '#64748b' : '#94a3b8'
                          }}>

                              {item.quantity} × $
                              {item.menuItem.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                        <span
                      className="font-semibold"
                      style={{
                        color: isDark ? '#f8fafc' : '#0f172a'
                      }}>

                          ${(item.menuItem.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                  )}
                  </div>

                  {/* Special Instructions */}
                  <div>
                    <label
                    className="block text-sm font-medium mb-2"
                    style={{
                      color: isDark ? '#f8fafc' : '#0f172a'
                    }}>

                      Special Instructions (optional)
                    </label>
                    <textarea
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    placeholder="Any allergies or special requests..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    style={{
                      background: isDark ? '#1e293b' : '#f1f5f9',
                      color: isDark ? '#f8fafc' : '#0f172a',
                      border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                    }} />

                  </div>

                  {/* Total */}
                  <div
                  className="rounded-xl p-4"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9'
                  }}>

                    <div className="flex justify-between items-center">
                      <span
                      style={{
                        color: isDark ? '#94a3b8' : '#64748b'
                      }}>

                        Subtotal
                      </span>
                      <span
                      className="text-2xl font-bold"
                      style={{
                        color: isDark ? '#f8fafc' : '#0f172a'
                      }}>

                        ${getSubtotal().toFixed(2)}
                      </span>
                    </div>
                    <p
                    className="text-sm mt-1"
                    style={{
                      color: isDark ? '#64748b' : '#94a3b8'
                    }}>

                      Tax and service charges will be calculated at billing
                    </p>
                  </div>
                </motion.div>
              }
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div
            className="flex items-center justify-between p-6 border-t"
            style={{
              borderColor: isDark ? '#1e293b' : '#e2e8f0'
            }}>

            <button
              onClick={handleClose}
              className="px-6 py-3 rounded-xl font-medium transition-colors"
              style={{
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#94a3b8' : '#64748b'
              }}>

              Cancel
            </button>

            {step < 3 ?
            <motion.button
              whileTap={{
                scale: 0.97
              }}
              onClick={() => setStep(step + 1)}
              disabled={step === 1 ? !canProceedStep1 : !canProceedStep2}
              className="px-6 py-3 rounded-xl font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-amber-500 to-amber-600 text-white">

                Continue
                <ArrowRightIcon className="w-5 h-5" />
              </motion.button> :

            <motion.button
              whileTap={{
                scale: 0.97
              }}
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-6 py-3 rounded-xl font-semibold flex items-center gap-2 disabled:opacity-50 bg-gradient-to-r from-amber-500 to-amber-600 text-white">

                {isSubmitting ?
              <>
                    <Loader2Icon className="w-5 h-5 animate-spin" />
                    Processing...
                  </> :

              <>
                    <CheckIcon className="w-5 h-5" />
                    Place Order
                  </>
              }
              </motion.button>
            }
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>);

}