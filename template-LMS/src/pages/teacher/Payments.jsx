
import { useState } from 'react'
import TeacherLayout from '../../components/teacher/TeacherLayout'
import './Payments.css'

function Payments() {
  const [payments, setPayments] = useState([
    {
      id: 1,
      student: 'Kavindu Perera',
      className: 'ICT - Grade 12',
      amount: 2500,
      dueDate: '2026-12-10',
      paymentDate: '2026-12-08',
      status: 'Paid'
    },
    {
      id: 2,
      student: 'Nethmi Silva',
      className: 'ICT - Grade 13',
      amount: 3000,
      dueDate: '2026-12-15',
      paymentDate: '-',
      status: 'Unpaid'
    },
    {
      id: 3,
      student: 'Tharindu Fernando',
      className: 'ICT - Grade 12',
      amount: 2500,
      dueDate: '2026-12-10',
      paymentDate: '2026-12-09',
      status: 'Paid'
    },
    {
      id: 4,
      student: 'Amaya Jayasinghe',
      className: 'ICT - Grade 13',
      amount: 3000,
      dueDate: '2026-12-15',
      paymentDate: '-',
      status: 'Unpaid'
    }
  ])

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)

  const [formData, setFormData] = useState({
    student: '',
    className: '',
    amount: '',
    dueDate: ''
  })

  // Calculate summary information
  const totalCollected = payments
    .filter(payment => payment.status === 'Paid')
    .reduce((total, payment) => total + Number(payment.amount), 0)

  const totalPending = payments
    .filter(payment => payment.status === 'Unpaid')
    .reduce((total, payment) => total + Number(payment.amount), 0)

  const paidCount = payments.filter(
    payment => payment.status === 'Paid'
  ).length

  const unpaidCount = payments.filter(
    payment => payment.status === 'Unpaid'
  ).length

  // Search and filter payments
  const filteredPayments = payments.filter(payment => {
    const matchesSearch =
      payment.student.toLowerCase().includes(search.toLowerCase()) ||
      String(payment.id).includes(search)

    const matchesStatus =
      statusFilter === 'All' || payment.status === statusFilter

    return matchesSearch && matchesStatus
  })

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Add new payment record
  const handleSubmit = (e) => {
    e.preventDefault()

    const newPayment = {
      id: Date.now(),
      student: formData.student,
      className: formData.className,
      amount: Number(formData.amount),
      dueDate: formData.dueDate,
      paymentDate: '-',
      status: 'Unpaid'
    }

    setPayments([...payments, newPayment])

    setFormData({
      student: '',
      className: '',
      amount: '',
      dueDate: ''
    })

    setShowForm(false)
  }

  // Mark payment as paid or unpaid
  const togglePaymentStatus = (id) => {
    setPayments(previousPayments =>
      previousPayments.map(payment => {
        if (payment.id === id) {
          const newStatus =
            payment.status === 'Paid' ? 'Unpaid' : 'Paid'

          return {
            ...payment,
            status: newStatus,
            paymentDate:
              newStatus === 'Paid'
                ? new Date().toISOString().split('T')[0]
                : '-'
          }
        }

        return payment
      })
    )
  }

  // Delete payment record
  const deletePayment = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this payment record?'
    )

    if (confirmDelete) {
      setPayments(previousPayments =>
        previousPayments.filter(payment => payment.id !== id)
      )
    }
  }

  return (
    <TeacherLayout> 
    <div className="payments-page">

      {/* Page Heading */}
      <div className="payments-heading">
        <div>
          <h1>Payments Management</h1>
          <p>Manage student payments and payment records.</p>
        </div>

        <button
          className="add-payment-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Add Payment
        </button>
      </div>

      {/* Summary Cards */}
      <div className="payment-summary">

        <div className="payment-card">
          <div className="payment-card-icon collected">💰</div>
          <div>
            <p>Total Collected</p>
            <h2>Rs. {totalCollected.toLocaleString()}</h2>
          </div>
        </div>

        <div className="payment-card">
          <div className="payment-card-icon pending">⏳</div>
          <div>
            <p>Pending Amount</p>
            <h2>Rs. {totalPending.toLocaleString()}</h2>
          </div>
        </div>

        <div className="payment-card">
          <div className="payment-card-icon paid">✓</div>
          <div>
            <p>Paid Payments</p>
            <h2>{paidCount}</h2>
          </div>
        </div>

        <div className="payment-card">
          <div className="payment-card-icon unpaid">!</div>
          <div>
            <p>Unpaid Payments</p>
            <h2>{unpaidCount}</h2>
          </div>
        </div>

      </div>

      {/* Add Payment Form */}
      {showForm && (
        <div className="payment-form-container">
          <div className="payment-form-heading">
            <h2>Add New Payment</h2>
            <button
              className="close-form-btn"
              onClick={() => setShowForm(false)}
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="payment-form">

            <div className="payment-input-group">
              <label>Student Name</label>
              <input
                type="text"
                name="student"
                value={formData.student}
                onChange={handleChange}
                placeholder="Enter student name"
                required
              />
            </div>

            <div className="payment-input-group">
              <label>Class</label>
              <select
                name="className"
                value={formData.className}
                onChange={handleChange}
                required
              >
                <option value="">Select Class</option>
                <option value="ICT - Grade 12">ICT - Grade 12</option>
                <option value="ICT - Grade 13">ICT - Grade 13</option>
              </select>
            </div>

            <div className="payment-input-group">
              <label>Amount (Rs.)</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                min="1"
                step="0.01"
                required
              />
            </div>

            <div className="payment-input-group">
              <label>Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="payment-form-actions">
              <button type="submit" className="save-payment-btn">
                Save Payment
              </button>

              <button
                type="button"
                className="cancel-payment-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Payment Records */}
      <div className="payment-records">

        <div className="payment-records-heading">
          <div>
            <h2>Payment Records</h2>
            <p>View and manage student payment details.</p>
          </div>

          <div className="payment-filters">

            <input
              type="text"
              placeholder="Search student or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Payments</option>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
            </select>

          </div>
        </div>

        <div className="payment-table-wrapper">
          <table className="payment-table">
            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Student</th>
                <th>Class</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Payment Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayments.length > 0 ? (
                filteredPayments.map(payment => (
                  <tr key={payment.id}>
                    <td>#{payment.id}</td>
                    <td>{payment.student}</td>
                    <td>{payment.className}</td>
                    <td>Rs. {Number(payment.amount).toLocaleString()}</td>
                    <td>{payment.dueDate}</td>
                    <td>{payment.paymentDate}</td>

                    <td>
                      <span
                        className={`payment-status ${
                          payment.status === 'Paid' ? 'status-paid' : 'status-unpaid'
                        }`}
                      >
                        {payment.status}
                      </span>
                    </td>

                    <td>
                      <div className="payment-actions">
                        <button
                          className="status-action-btn"
                          onClick={() => togglePaymentStatus(payment.id)}
                        >
                          {payment.status === 'Paid' ? 'Undo' : 'Mark Paid'}
                        </button>

                        <button
                          className="delete-payment-btn"
                          onClick={() => deletePayment(payment.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="no-payments">
                    No payment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="payment-table-footer">
          Showing {filteredPayments.length} of {payments.length} payment records
        </div>

      </div>

      <p className="payment-demo-note">
        Demo mode: These payment records are sample frontend data.
      </p>

    </div>
    </TeacherLayout>
  )
}

export default Payments
