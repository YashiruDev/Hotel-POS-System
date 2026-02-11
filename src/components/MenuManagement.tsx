import React, { useState, Children } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SearchIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  XIcon,
  ImageIcon,
  CheckIcon } from
'lucide-react';
import { MenuItem, Category } from '../types';
interface MenuManagementProps {
  menuItems: MenuItem[];
  isDark: boolean;
  onAddItem: (item: Omit<MenuItem, 'id'>) => void;
  onUpdateItem: (id: string, item: Partial<MenuItem>) => void;
  onDeleteItem: (id: string) => void;
}
const categories: Category[] = [
'Starters',
'Main Course',
'Desserts',
'Drinks',
'Specials'];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0
  }
};
export function MenuManagement({
  menuItems,
  isDark,
  onAddItem,
  onUpdateItem,
  onDeleteItem
}: MenuManagementProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>(
    'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Starters' as Category,
    imageUrl: '',
    available: true
  });
  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'Starters',
      imageUrl: '',
      available: true
    });
    setEditingItem(null);
  };
  const openAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };
  const openEditModal = (item: MenuItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      imageUrl: item.imageUrl,
      available: item.available
    });
    setIsModalOpen(true);
  };
  const handleSubmit = () => {
    const itemData = {
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      category: formData.category,
      imageUrl:
      formData.imageUrl ||
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
      available: formData.available
    };
    if (editingItem) {
      onUpdateItem(editingItem.id, itemData);
    } else {
      onAddItem(itemData);
    }
    setIsModalOpen(false);
    resetForm();
  };
  const handleDelete = (id: string) => {
    onDeleteItem(id);
    setDeleteConfirm(null);
  };
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
    selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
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
      className="p-6 space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1
          className="text-2xl font-bold"
          style={{
            color: isDark ? '#f8fafc' : '#0f172a'
          }}>

          Menu Management
        </h1>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <SearchIcon
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
              style={{
                color: isDark ? '#64748b' : '#94a3b8'
              }} />

            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 rounded-xl w-64 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              style={{
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#f8fafc' : '#0f172a',
                border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
              }} />

          </div>

          {/* Add Button */}
          <motion.button
            whileTap={{
              scale: 0.97
            }}
            onClick={openAddModal}
            className="px-4 py-2.5 rounded-xl font-semibold flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white">

            <PlusIcon className="w-5 h-5" />
            Add Item
          </motion.button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`relative px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors`}
          style={{
            color:
            selectedCategory === 'All' ?
            isDark ?
            '#fbbf24' :
            '#d97706' :
            isDark ?
            '#94a3b8' :
            '#64748b'
          }}>

          {selectedCategory === 'All' &&
          <motion.div
            layoutId="activeMenuCategory"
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
          <span className="relative z-10">All</span>
          <span
            className="relative z-10 ml-2 px-2 py-0.5 rounded-md text-xs"
            style={{
              background: isDark ? '#334155' : '#e2e8f0',
              color: isDark ? '#94a3b8' : '#64748b'
            }}>

            {menuItems.length}
          </span>
        </button>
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
            layoutId="activeMenuCategory"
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
            <span
            className="relative z-10 ml-2 px-2 py-0.5 rounded-md text-xs"
            style={{
              background: isDark ? '#334155' : '#e2e8f0',
              color: isDark ? '#94a3b8' : '#64748b'
            }}>

              {menuItems.filter((i) => i.category === category).length}
            </span>
          </button>
        )}
      </div>

      {/* Menu Items Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

        {filteredItems.map((item) =>
        <motion.div
          key={item.id}
          variants={itemVariants}
          className="group glass-card rounded-2xl overflow-hidden">

            <div className="relative">
              <div
              className="h-40 bg-cover bg-center"
              style={{
                backgroundImage: `url(${item.imageUrl})`
              }} />

              {!item.available &&
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="px-3 py-1 rounded-lg bg-red-500/20 text-red-400 text-sm font-medium">
                    Unavailable
                  </span>
                </div>
            }
              <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <motion.button
                whileTap={{
                  scale: 0.9
                }}
                onClick={() => openEditModal(item)}
                className="p-2 rounded-lg bg-white/90 text-slate-700 hover:bg-white transition-colors">

                  <PencilIcon className="w-4 h-4" />
                </motion.button>
                <motion.button
                whileTap={{
                  scale: 0.9
                }}
                onClick={() => setDeleteConfirm(item.id)}
                className="p-2 rounded-lg bg-red-500/90 text-white hover:bg-red-500 transition-colors">

                  <TrashIcon className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3
                className="font-semibold line-clamp-1"
                style={{
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                  {item.name}
                </h3>
                <span className="text-lg font-bold text-amber-500">
                  ${item.price.toFixed(2)}
                </span>
              </div>
              <p
              className="text-sm line-clamp-2 mb-3"
              style={{
                color: isDark ? '#64748b' : '#94a3b8'
              }}>

                {item.description}
              </p>
              <div className="flex items-center justify-between">
                <span
                className="text-xs px-2 py-1 rounded-lg"
                style={{
                  background: isDark ? '#334155' : '#e2e8f0',
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                  {item.category}
                </span>
                <button
                onClick={() =>
                onUpdateItem(item.id, {
                  available: !item.available
                })
                }
                className={`relative w-10 h-6 rounded-full transition-colors ${item.available ? 'bg-emerald-500' : isDark ? 'bg-slate-600' : 'bg-slate-300'}`}>

                  <motion.div
                  animate={{
                    x: item.available ? 16 : 2
                  }}
                  className="absolute top-1 w-4 h-4 rounded-full bg-white shadow" />

                </button>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen &&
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
          onClick={() => setIsModalOpen(false)}>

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
            className="w-full max-w-lg rounded-2xl p-6"
            style={{
              background: isDark ? '#0f172a' : '#ffffff'
            }}>

              <div className="flex items-center justify-between mb-6">
                <h2
                className="text-xl font-bold"
                style={{
                  color: isDark ? '#f8fafc' : '#0f172a'
                }}>

                  {editingItem ? 'Edit Item' : 'Add New Item'}
                </h2>
                <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl transition-colors"
                style={{
                  background: isDark ? '#1e293b' : '#f1f5f9',
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                  <XIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Image Preview */}
                <div
                className="h-32 rounded-xl bg-cover bg-center flex items-center justify-center"
                style={{
                  backgroundImage: formData.imageUrl ?
                  `url(${formData.imageUrl})` :
                  undefined,
                  background: !formData.imageUrl ?
                  isDark ?
                  '#1e293b' :
                  '#f1f5f9' :
                  undefined
                }}>

                  {!formData.imageUrl &&
                <ImageIcon
                  className="w-8 h-8"
                  style={{
                    color: isDark ? '#64748b' : '#94a3b8'
                  }} />

                }
                </div>

                {/* Name */}
                <div>
                  <label
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Name
                  </label>
                  <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value
                  })
                  }
                  placeholder="Item name"
                  className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9',
                    color: isDark ? '#f8fafc' : '#0f172a',
                    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                  }} />

                </div>

                {/* Description */}
                <div>
                  <label
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Description
                  </label>
                  <textarea
                  value={formData.description}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value
                  })
                  }
                  placeholder="Item description"
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9',
                    color: isDark ? '#f8fafc' : '#0f172a',
                    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                  }} />

                </div>

                {/* Price & Category */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                    className="block text-sm font-medium mb-2"
                    style={{
                      color: isDark ? '#f8fafc' : '#0f172a'
                    }}>

                      Price ($)
                    </label>
                    <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      price: e.target.value
                    })
                    }
                    placeholder="0.00"
                    className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    style={{
                      background: isDark ? '#1e293b' : '#f1f5f9',
                      color: isDark ? '#f8fafc' : '#0f172a',
                      border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                    }} />

                  </div>
                  <div>
                    <label
                    className="block text-sm font-medium mb-2"
                    style={{
                      color: isDark ? '#f8fafc' : '#0f172a'
                    }}>

                      Category
                    </label>
                    <select
                    value={formData.category}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value as Category
                    })
                    }
                    className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    style={{
                      background: isDark ? '#1e293b' : '#f1f5f9',
                      color: isDark ? '#f8fafc' : '#0f172a',
                      border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                    }}>

                      {categories.map((cat) =>
                    <option key={cat} value={cat}>
                          {cat}
                        </option>
                    )}
                    </select>
                  </div>
                </div>

                {/* Image URL */}
                <div>
                  <label
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Image URL
                  </label>
                  <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    imageUrl: e.target.value
                  })
                  }
                  placeholder="https://..."
                  className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  style={{
                    background: isDark ? '#1e293b' : '#f1f5f9',
                    color: isDark ? '#f8fafc' : '#0f172a',
                    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`
                  }} />

                </div>

                {/* Available Toggle */}
                <div className="flex items-center justify-between">
                  <span
                  style={{
                    color: isDark ? '#f8fafc' : '#0f172a'
                  }}>

                    Available
                  </span>
                  <button
                  onClick={() =>
                  setFormData({
                    ...formData,
                    available: !formData.available
                  })
                  }
                  className={`relative w-12 h-7 rounded-full transition-colors ${formData.available ? 'bg-emerald-500' : isDark ? 'bg-slate-600' : 'bg-slate-300'}`}>

                    <motion.div
                    animate={{
                      x: formData.available ? 22 : 3
                    }}
                    className="absolute top-1 w-5 h-5 rounded-full bg-white shadow" />

                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-6">
                <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-4 py-3 rounded-xl font-medium transition-colors"
                style={{
                  background: isDark ? '#1e293b' : '#f1f5f9',
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                  Cancel
                </button>
                <motion.button
                whileTap={{
                  scale: 0.97
                }}
                onClick={handleSubmit}
                disabled={!formData.name || !formData.price}
                className="flex-1 px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50 bg-gradient-to-r from-amber-500 to-amber-600 text-white">

                  <CheckIcon className="w-5 h-5" />
                  {editingItem ? 'Update' : 'Add Item'}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteConfirm &&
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
          onClick={() => setDeleteConfirm(null)}>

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
            className="w-full max-w-sm rounded-2xl p-6 text-center"
            style={{
              background: isDark ? '#0f172a' : '#ffffff'
            }}>

              <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
                <TrashIcon className="w-8 h-8 text-red-400" />
              </div>
              <h3
              className="text-lg font-bold mb-2"
              style={{
                color: isDark ? '#f8fafc' : '#0f172a'
              }}>

                Delete Item?
              </h3>
              <p
              style={{
                color: isDark ? '#64748b' : '#94a3b8'
              }}>

                This action cannot be undone.
              </p>
              <div className="flex gap-3 mt-6">
                <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-3 rounded-xl font-medium transition-colors"
                style={{
                  background: isDark ? '#1e293b' : '#f1f5f9',
                  color: isDark ? '#94a3b8' : '#64748b'
                }}>

                  Cancel
                </button>
                <motion.button
                whileTap={{
                  scale: 0.97
                }}
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 px-4 py-3 rounded-xl font-semibold bg-red-500 text-white">

                  Delete
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </motion.div>);

}