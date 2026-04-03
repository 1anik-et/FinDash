import { useState, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import FilterBar from './FilterBar';
import DataTable from './DataTable';
import AddModal from './AddModal';
import Button from '../../components/shared/Button';
import { Plus, Download } from 'lucide-react';

export default function Transactions() {
  const { transactions, userRole } = useAppContext();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null); // Tracks the item being edited
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortOrder, setSortOrder] = useState('date-desc');

  const filteredAndSortedData = useMemo(() => {
    let result = [...transactions];
    if (searchTerm) {
      result = result.filter(tx => 
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filterType !== 'all') result = result.filter(tx => tx.type === filterType);
    
    result.sort((a, b) => {
      if (sortOrder === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (sortOrder === 'date-asc') return new Date(a.date) - new Date(b.date);
      if (sortOrder === 'amount-desc') return b.amount - a.amount;
      if (sortOrder === 'amount-asc') return a.amount - b.amount;
      return 0;
    });
    return result;
  }, [transactions, searchTerm, filterType, sortOrder]);

  const exportToJSON = () => {
    const dataStr = JSON.stringify(transactions, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = "transactions_export.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportToCSV = () => {
    const headers = ["ID", "Date", "Description", "Amount", "Category", "Type"];
    const rows = transactions.map(tx => 
      [tx.id, tx.date, `"${tx.description}"`, tx.amount, tx.category, tx.type].join(",")
    );
    const csvContent = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = "transactions_export.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAddClick = () => {
    setEditingTransaction(null); // Clear any edit state
    setIsModalOpen(true);
  };

  const handleEditClick = (transaction) => {
    setEditingTransaction(transaction); // Set the specific item to edit
    setIsModalOpen(true);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors">Transactions</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 transition-colors">Manage and view your financial history.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" onClick={exportToCSV} className="text-sm">
            <Download size={16} /> CSV
          </Button>
          <Button variant="secondary" onClick={exportToJSON} className="text-sm">
            <Download size={16} /> JSON
          </Button>

          {userRole === 'admin' && (
            <Button onClick={handleAddClick}>
              <Plus size={18} /> Add Transaction
            </Button>
          )}
        </div>
      </div>

      <FilterBar 
        searchTerm={searchTerm} setSearchTerm={setSearchTerm}
        filterType={filterType} setFilterType={setFilterType}
        sortOrder={sortOrder} setSortOrder={setSortOrder}
      />

      <DataTable data={filteredAndSortedData} onEdit={handleEditClick} />

      <AddModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        editingTransaction={editingTransaction} 
      />
    </div>
  );
}