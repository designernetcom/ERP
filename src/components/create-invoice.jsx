import React, { useState, useEffect } from 'react';

// --- Inline Styles (No External CSS Needed) ---

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    padding: '24px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 4px 0',
  },
  subtitle: {
    fontSize: '14px',
    color: '#64748b',
    margin: 0,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    border: '1px solid #e2e8f0',
    marginBottom: '24px',
    overflow: 'hidden',
  },
  cardHeader: {
    padding: '20px 24px',
    borderBottom: '1px solid #f1f5f9',
    backgroundColor: '#fafafa',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#1e293b',
    margin: 0,
  },
  cardBody: {
    padding: '24px',
  },
  grid2: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
  },
  grid4: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  input: {
    padding: '12px 16px',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    color: '#0f172a',
    backgroundColor: '#ffffff',
    transition: 'all 0.2s',
    outline: 'none',
  },
  inputFocus: {
    borderColor: '#3b82f6',
    boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
  },
  select: {
    padding: '12px 40px 12px 16px',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    color: '#0f172a',
    backgroundColor: '#ffffff',
    cursor: 'pointer',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 12px center',
    width: '100%',
  },
  textarea: {
    padding: '12px 16px',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    color: '#0f172a',
    backgroundColor: '#ffffff',
    resize: 'vertical',
    minHeight: '80px',
    fontFamily: 'inherit',
  },
  button: {
    padding: '12px 24px',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    border: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.2s',
  },
  buttonPrimary: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)',
  },
  buttonSecondary: {
    backgroundColor: '#ffffff',
    color: '#475569',
    border: '1px solid #e2e8f0',
  },
  buttonDanger: {
    backgroundColor: '#fef2f2',
    color: '#dc2626',
    border: '1px solid #fecaca',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '14px',
  },
  tableHeader: {
    backgroundColor: '#f8fafc',
    borderBottom: '2px solid #e2e8f0',
  },
  tableHeaderCell: {
    padding: '16px',
    textAlign: 'left',
    fontSize: '12px',
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  tableCell: {
    padding: '16px',
    borderBottom: '1px solid #f1f5f9',
    color: '#334155',
  },
  tableInput: {
    width: '100%',
    padding: '8px 12px',
    border: '1px solid #e2e8f0',
    borderRadius: '6px',
    fontSize: '14px',
    outline: 'none',
  },
  summaryCard: {
    background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
    color: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
    fontSize: '14px',
  },
  summaryLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  summaryValue: {
    fontWeight: '600',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '16px',
    paddingTop: '16px',
    borderTop: '1px solid rgba(255, 255, 255, 0.2)',
  },
  totalLabel: {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  totalValue: {
    fontSize: '28px',
    fontWeight: '700',
  },
  statusBadge: (status) => ({
    display: 'inline-flex',
    alignItems: 'center',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    backgroundColor: status === 'paid' ? '#dcfce7' : status === 'pending' ? '#ffedd5' : '#dbeafe',
    color: status === 'paid' ? '#166534' : status === 'pending' ? '#9a3412' : '#1e40af',
  }),
  bottomBar: {
    position: 'sticky',
    bottom: '24px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    border: '1px solid #e2e8f0',
  },
  icon: {
    width: '20px',
    height: '20px',
    display: 'inline-block',
    verticalAlign: 'middle',
  }
};

// --- Icons as Components ---

const Icons = {
  Plus: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>,
  Trash: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>,
  Save: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>,
  Send: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>,
  Eye: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>,
  Calendar: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  User: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
  FileText: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
  CreditCard: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
  Calculator: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
  Check: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>,
  Building: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  Wallet: () => <svg style={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
};

// --- Mock Data ---

const CUSTOMERS = [
  { id: 1, name: 'ABC Pvt Ltd', email: 'abc@gmail.com', phone: '+91 9876543210', gst: '27ABCDE1234F1Z5', address: '123 Industrial Area, Mumbai' },
  { id: 2, name: 'Tech Solutions Inc', email: 'contact@techsol.com', phone: '+1 555-0199', gst: 'US123456789', address: '456 Silicon Valley, CA' },
  { id: 3, name: 'Global Manufacturing', email: 'procurement@globalmfg.com', phone: '+44 20 7946 0958', gst: 'GB987654321', address: '789 Factory Lane, London' },
];

const INITIAL_ITEMS = [
  { id: 1, product: 'Robot Welding System', description: 'Advanced industrial welding automation', qty: 2, price: 25000, tax: 18 }
];

// --- Main Component ---

const InvoiceForm = () => {
  const [invoiceData, setInvoiceData] = useState({
    invoiceNo: 'INV-2024-1023',
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    orderRef: 'SO-110',
    type: 'service',
    customerId: '',
    paymentMethod: 'bank_transfer',
    status: 'pending',
    transactionId: '',
    notes: '',
    terms: 'Payment due within 10 days. Late payments subject to 2% monthly service charge.',
    discount: 2000,
  });

  const [items, setItems] = useState(INITIAL_ITEMS);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Calculations
  const subtotal = items.reduce((acc, item) => acc + (item.qty * item.price), 0);
  const totalTax = items.reduce((acc, item) => acc + (item.qty * item.price * (item.tax / 100)), 0);
  const discountAmount = parseFloat(invoiceData.discount) || 0;
  const totalAmount = subtotal + totalTax - discountAmount;

  const handleCustomerChange = (e) => {
    const customer = CUSTOMERS.find(c => c.id === parseInt(e.target.value));
    setSelectedCustomer(customer || null);
    setInvoiceData({...invoiceData, customerId: e.target.value});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInvoiceData({ ...invoiceData, [name]: value });
  };

  const handleItemChange = (id, field, value) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: field === 'product' || field === 'description' ? value : parseFloat(value) || 0 } : item
    ));
  };

  const addItem = () => {
    const newItem = {
      id: Date.now(),
      product: '',
      description: '',
      qty: 1,
      price: 0,
      tax: 18
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const getButtonStyle = (variant) => {
    const base = { ...styles.button };
    if (variant === 'primary') return { ...base, ...styles.buttonPrimary };
    if (variant === 'secondary') return { ...base, ...styles.buttonSecondary };
    if (variant === 'danger') return { ...base, ...styles.buttonDanger };
    return base;
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Create New Invoice</h1>
          <p style={styles.subtitle}>Generate and manage billing invoices for customers</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button style={getButtonStyle('secondary')}>
            <Icons.Eye /> Preview
          </button>
          <button style={getButtonStyle('primary')}>
            <Icons.Save /> Save Invoice
          </button>
          <button style={getButtonStyle('primary')}>
            <Icons.Send /> Save & Send
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        
        {/* Left Column */}
        <div style={{ flex: '1 1 600px' }}>
          
          {/* Invoice Details */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <Icons.FileText />
              <h3 style={styles.cardTitle}>Invoice Basic Details</h3>
            </div>
            <div style={styles.cardBody}>
              <div style={styles.grid4}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Invoice Number</label>
                  <input 
                    type="text" 
                    value={invoiceData.invoiceNo} 
                    readOnly 
                    style={{...styles.input, backgroundColor: '#f1f5f9', cursor: 'not-allowed'}}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Reference Order</label>
                  <input 
                    type="text" 
                    name="orderRef"
                    value={invoiceData.orderRef}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Invoice Date</label>
                  <input 
                    type="date" 
                    name="date"
                    value={invoiceData.date}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Due Date</label>
                  <input 
                    type="date" 
                    name="dueDate"
                    value={invoiceData.dueDate}
                    onChange={handleInputChange}
                    style={styles.input}
                  />
                </div>
              </div>
              <div style={{...styles.grid2, marginTop: '16px'}}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Billing Type</label>
                  <select 
                    name="type"
                    value={invoiceData.type}
                    onChange={handleInputChange}
                    style={styles.select}
                  >
                    <option value="product">Product</option>
                    <option value="service">Service</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <Icons.Building />
              <h3 style={styles.cardTitle}>Customer Information</h3>
            </div>
            <div style={styles.cardBody}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Select Customer</label>
                <select 
                  onChange={handleCustomerChange}
                  value={invoiceData.customerId}
                  style={styles.select}
                >
                  <option value="">-- Select Customer --</option>
                  {CUSTOMERS.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {selectedCustomer && (
                <div style={{...styles.grid2, marginTop: '20px'}}>
                  <div style={{...styles.formGroup}}>
                    <label style={styles.label}>Company Name</label>
                    <input type="text" value={selectedCustomer.name} readOnly style={{...styles.input, backgroundColor: '#f8fafc'}} />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>GST Number</label>
                    <input type="text" value={selectedCustomer.gst} readOnly style={{...styles.input, backgroundColor: '#f8fafc'}} />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Email</label>
                    <input type="text" value={selectedCustomer.email} readOnly style={{...styles.input, backgroundColor: '#f8fafc'}} />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Phone</label>
                    <input type="text" value={selectedCustomer.phone} readOnly style={{...styles.input, backgroundColor: '#f8fafc'}} />
                  </div>
                  <div style={{...styles.formGroup, gridColumn: '1 / -1'}}>
                    <label style={styles.label}>Billing Address</label>
                    <textarea value={selectedCustomer.address} readOnly style={{...styles.textarea, backgroundColor: '#f8fafc'}} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Items Table */}
          <div style={styles.card}>
            <div style={{...styles.cardHeader, justifyContent: 'space-between'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                <Icons.Calculator />
                <h3 style={styles.cardTitle}>Product / Service Details</h3>
              </div>
              <button 
                onClick={addItem}
                style={{...getButtonStyle('secondary'), padding: '8px 16px'}}
              >
                <Icons.Plus /> Add Item
              </button>
            </div>
            <div style={{overflowX: 'auto'}}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHeader}>
                    <th style={styles.tableHeaderCell}>Product</th>
                    <th style={styles.tableHeaderCell}>Description</th>
                    <th style={{...styles.tableHeaderCell, textAlign: 'center'}}>Qty</th>
                    <th style={{...styles.tableHeaderCell, textAlign: 'right'}}>Price</th>
                    <th style={{...styles.tableHeaderCell, textAlign: 'center'}}>Tax</th>
                    <th style={{...styles.tableHeaderCell, textAlign: 'right'}}>Total</th>
                    <th style={styles.tableHeaderCell}></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td style={styles.tableCell}>
                        <input 
                          type="text" 
                          value={item.product}
                          onChange={(e) => handleItemChange(item.id, 'product', e.target.value)}
                          style={styles.tableInput}
                          placeholder="Item name"
                        />
                      </td>
                      <td style={styles.tableCell}>
                        <input 
                          type="text" 
                          value={item.description}
                          onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                          style={{...styles.tableInput, fontSize: '12px'}}
                          placeholder="Description"
                        />
                      </td>
                      <td style={{...styles.tableCell, textAlign: 'center'}}>
                        <input 
                          type="number" 
                          min="1"
                          value={item.qty}
                          onChange={(e) => handleItemChange(item.id, 'qty', e.target.value)}
                          style={{...styles.tableInput, width: '60px', textAlign: 'center'}}
                        />
                      </td>
                      <td style={{...styles.tableCell, textAlign: 'right'}}>
                        <input 
                          type="number" 
                          value={item.price}
                          onChange={(e) => handleItemChange(item.id, 'price', e.target.value)}
                          style={{...styles.tableInput, width: '100px', textAlign: 'right'}}
                        />
                      </td>
                      <td style={{...styles.tableCell, textAlign: 'center'}}>
                        <span style={{padding: '4px 8px', backgroundColor: '#f1f5f9', borderRadius: '4px', fontSize: '12px'}}>
                          {item.tax}%
                        </span>
                      </td>
                      <td style={{...styles.tableCell, textAlign: 'right', fontWeight: '600'}}>
                        ₹{(item.qty * item.price).toLocaleString()}
                      </td>
                      <td style={styles.tableCell}>
                        <button 
                          onClick={() => removeItem(item.id)}
                          style={{...getButtonStyle('danger'), padding: '6px'}}
                        >
                          <Icons.Trash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Notes - Mobile */}
          <div style={{...styles.card, display: 'block'}}>
            <div style={styles.cardHeader}>
              <Icons.FileText />
              <h3 style={styles.cardTitle}>Notes & Terms</h3>
            </div>
            <div style={styles.cardBody}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Customer Notes</label>
                <textarea 
                  name="notes"
                  value={invoiceData.notes}
                  onChange={handleInputChange}
                  style={styles.textarea}
                  placeholder="Additional notes..."
                />
              </div>
              <div style={{...styles.formGroup, marginTop: '16px'}}>
                <label style={styles.label}>Payment Terms</label>
                <textarea 
                  name="terms"
                  value={invoiceData.terms}
                  onChange={handleInputChange}
                  style={styles.textarea}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Summary */}
        <div style={{ flex: '0 0 350px' }}>
          
          {/* Total Summary */}
          <div style={styles.summaryCard}>
            <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px'}}>
              <Icons.Wallet />
              <h3 style={{margin: 0, fontSize: '18px', fontWeight: '600'}}>Billing Summary</h3>
            </div>
            
            <div style={styles.summaryRow}>
              <span style={styles.summaryLabel}>Subtotal</span>
              <span style={styles.summaryValue}>₹{subtotal.toLocaleString()}</span>
            </div>
            
            <div style={styles.summaryRow}>
              <span style={styles.summaryLabel}>Discount</span>
              <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                <span style={{color: 'rgba(255,255,255,0.6)'}}>-</span>
                <input 
                  type="number" 
                  name="discount"
                  value={invoiceData.discount}
                  onChange={handleInputChange}
                  style={{
                    width: '100px',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: '#fff',
                    textAlign: 'right'
                  }}
                />
              </div>
            </div>

            <div style={styles.summaryRow}>
              <span style={styles.summaryLabel}>Tax (GST)</span>
              <span style={styles.summaryValue}>₹{totalTax.toLocaleString()}</span>
            </div>

            <div style={styles.totalRow}>
              <span style={styles.totalLabel}>Total Amount</span>
              <span style={styles.totalValue}>₹{totalAmount.toLocaleString()}</span>
            </div>
          </div>

          {/* Payment Information */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <Icons.CreditCard />
              <h3 style={styles.cardTitle}>Payment Information</h3>
            </div>
            <div style={styles.cardBody}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Payment Method</label>
                <select 
                  name="paymentMethod"
                  value={invoiceData.paymentMethod}
                  onChange={handleInputChange}
                  style={styles.select}
                >
                  <option value="upi">UPI</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                </select>
              </div>

              <div style={{...styles.formGroup, marginTop: '16px'}}>
                <label style={styles.label}>Payment Status</label>
                <div style={{display: 'flex', gap: '8px'}}>
                  {['pending', 'paid', 'partial'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setInvoiceData({...invoiceData, status})}
                      style={{
                        flex: 1,
                        padding: '8px',
                        borderRadius: '8px',
                        border: 'none',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        textTransform: 'capitalize',
                        backgroundColor: invoiceData.status === status ? '#dbeafe' : '#f1f5f9',
                        color: invoiceData.status === status ? '#1e40af' : '#64748b',
                      }}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{...styles.formGroup, marginTop: '16px'}}>
                <label style={styles.label}>Transaction ID (Optional)</label>
                <input 
                  type="text" 
                  name="transactionId"
                  value={invoiceData.transactionId}
                  onChange={handleInputChange}
                  style={styles.input}
                  placeholder="e.g. TXN123456"
                />
              </div>
            </div>
          </div>

          {/* Notes - Desktop */}
          <div style={{...styles.card, display: 'block'}}>
            <div style={styles.cardBody}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Additional Notes</label>
                <textarea 
                  name="notes"
                  rows="4"
                  value={invoiceData.notes}
                  onChange={handleInputChange}
                  style={styles.textarea}
                  placeholder="Additional information..."
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Action Bar */}
      <div style={styles.bottomBar}>
        <div style={{display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '14px'}}>
          <div style={{width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981'}}></div>
          <span>All changes saved automatically</span>
        </div>
        <div style={{display: 'flex', gap: '12px'}}>
          <button style={getButtonStyle('secondary')}>
            Cancel
          </button>
          <button style={getButtonStyle('secondary')}>
            <Icons.Eye /> Preview
          </button>
          <button style={getButtonStyle('primary')}>
            <Icons.Send /> Save & Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceForm;