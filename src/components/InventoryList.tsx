import { Edit2, Trash2, MapPin, Calendar, Package } from 'lucide-react';
import { InventoryItem } from '../App';

interface InventoryListProps {
  items: InventoryItem[];
  onEdit: (item: InventoryItem) => void;
  onDelete: (id: string) => void;
}

export function InventoryList({ items, onEdit, onDelete }: InventoryListProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500">Tidak ada barang ditemukan</p>
        <p className="text-sm text-gray-400 mt-1">
          Mulai dengan menambahkan barang pertama
        </p>
      </div>
    );
  }

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Baik':
        return 'bg-green-100 text-green-800';
      case 'Rusak Ringan':
        return 'bg-yellow-100 text-yellow-800';
      case 'Rusak Berat':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="text-left px-4 py-3 text-sm text-gray-600">Nama Barang</th>
            <th className="text-left px-4 py-3 text-sm text-gray-600">Kategori</th>
            <th className="text-left px-4 py-3 text-sm text-gray-600">Jumlah</th>
            <th className="text-left px-4 py-3 text-sm text-gray-600">Kondisi</th>
            <th className="text-left px-4 py-3 text-sm text-gray-600">Lokasi</th>
            <th className="text-left px-4 py-3 text-sm text-gray-600">Tanggal Beli</th>
            <th className="text-right px-4 py-3 text-sm text-gray-600">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b hover:bg-gray-50 transition-colors">
              <td className="px-4 py-4">
                <div>
                  <div className="text-gray-900">{item.name}</div>
                  {item.notes && (
                    <div className="text-sm text-gray-500 mt-1">{item.notes}</div>
                  )}
                </div>
              </td>
              <td className="px-4 py-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-blue-100 text-blue-800">
                  {item.category}
                </span>
              </td>
              <td className="px-4 py-4 text-gray-900">
                {item.quantity}
              </td>
              <td className="px-4 py-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${getConditionColor(item.condition)}`}>
                  {item.condition}
                </span>
              </td>
              <td className="px-4 py-4">
                <div className="flex items-center gap-1.5 text-gray-700">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{item.location}</span>
                </div>
              </td>
              <td className="px-4 py-4">
                {item.purchaseDate ? (
                  <div className="flex items-center gap-1.5 text-gray-700">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">
                      {new Date(item.purchaseDate).toLocaleDateString('id-ID')}
                    </span>
                  </div>
                ) : (
                  <span className="text-gray-400 text-sm">-</span>
                )}
              </td>
              <td className="px-4 py-4">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => onEdit(item)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
