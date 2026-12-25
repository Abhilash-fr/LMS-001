
import { useState } from 'react'
import './Payments.css'

function Payments() {

  const [selectedStatus, setSelectedStatus] = useState('All')
  const [selectedSubject, setSelectedSubject] = useState('All')
  const [selectedPayment, setSelectedPayment] = useState(null)

  const payments = [
    {
      id: 'PAY001',
      subject: 'Combined Mathematics',
      teacher: 'Mr. Perera',
      month: 'December 2026',
      amount: 2500,
      date: '2026-12-05',
      status: 'Paid'
    },
    {
      id: 'PAY002',
      subject: 'Physics',
      teacher: 'Mrs. Fernando',
      month: 'December 2026',
      amount: 3000,
      date: '2026-12-06',
      status: 'Pending'
    },
    {
      id: 'PAY003',
      subject: 'Chemistry',
      teacher: 'Mr. Silva',
      month: 'December 2026',
      amount: 2500,
      date: '2026-12-07',
      status: 'Paid'
    },
    {
      id: 'PAY004',
      subject: 'Information Technology',
      teacher: 'Ms. Kumari',
      month: 'December 2026',
      amount: 2000,
      date: '2026-12-08',
      status: 'Pending'
    },
    {
      id: 'PAY005',
      subject: 'English',
      teacher: 'Mr. Silva',
      month: 'November 2026',
      amount: 1500,
      date: '2026-11-05',
      status: 'Paid'
    }
  ]

  const totalFees = payments.reduce(
    (total, item) => total + item.amount, 0
  )

  const paidAmount = payments
    .filter(item => item.status === 'Paid')
    .reduce((total, item) => total + item.amount, 0)

  const pendingAmount = payments
    .filter(item => item.status === 'Pending')
    .reduce((total, item) => total + item.amount, 0)

  const filteredPayments = payments.filter(item => {
    const statusMatch =
      selectedStatus === 'All' ||
      item.status === selectedStatus

    const subjectMatch =
      selectedSubject === 'All' ||
      item.subject === selectedSubject

    return statusMatch && subjectMatch
  })

  const formatCurrency = amount =>
    `Rs. ${amount.toLocaleString('en-LK')}`

  return (
    <div className="student-payments-page">

      <div className="student-payments-header">
        <div>
          <h1>My Payments</h1>
          <p>View your tuition fees and payment history.</p>
        </div>
      </div>

      {/* Summary Cards */}

      <div className="student-payment-stats">

        <div className="student-payment-stat">
          <div className="student-payment-icon blue">💰</div>
          <div>
            <p>Total Fees</p>
            <h2>{formatCurrency(totalFees)}</h2>
          </div>
        </div>

        <div className="student-payment-stat">
          <div className="student-payment-icon green">✅</div>
          <div>
            <p>Paid Amount</p>
            <h2>{formatCurrency(paidAmount)}</h2>
          </div>
        </div>

        <div className="student-payment-stat">
          <div className="student-payment-icon orange">⏳</div>
          <div>
            <p>Pending Amount</p>
            <h2>{formatCurrency(pendingAmount)}</h2>
          </div>
        </div>

        <div className="student-payment-stat">
          <div className="student-payment-icon purple">📄</div>
          <div>
            <p>Total Records</p>
            <h2>{payments.length}</h2>
          </div>
        </div>

      </div>

      {/* Payment Overview */}

      <div className="student-payment-overview">

        <div>
          <h2>Payment Overview</h2>
          <p>Your payment progress for all recorded fees.</p>
        </div>

        <div className="student-payment-progress-info">
          <span>Payment Completion</span>
          <strong>
            {totalFees === 0
              ? 0
              : Math.round((paidAmount / totalFees) * 100)}%
          </strong>
        </div>

        <div className="student-payment-progress-track">
          <div
            className="student-payment-progress-fill"
            style={{
              width: `${totalFees === 0
                ? 0
                : (paidAmount / totalFees) * 100}%`
            }}
          ></div>
        </div>

        <p>
          {formatCurrency(paidAmount)} paid out of{' '}
          {formatCurrency(totalFees)}.
        </p>

      </div>

      {/* Payment History */}

      <div className="student-payment-history">

        <div className="student-payment-history-header">

          <div>
            <h2>Payment History</h2>
            <p>Review your recorded tuition fee payments.</p>
          </div>

          <div className="student-payment-filters">

            <select
              value={selectedSubject}
              onChange={e => setSelectedSubject(e.target.value)}
            >
              <option value="All">All Subjects</option>
              <option value="Combined Mathematics">Combined Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Information Technology">Information Technology</option>
              <option value="English">English</option>
            </select>

            <select
              value={selectedStatus}
              onChange={e => setSelectedStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>

          </div>

        </div>

        <div className="student-payment-table-wrapper">

          <table className="student-payment-table">

            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Subject</th>
                <th>Month</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredPayments.length > 0 ? (
                filteredPayments.map(item => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.subject}</td>
                    <td>{item.month}</td>
                    <td>{formatCurrency(item.amount)}</td>
                    <td>
                      {new Date(item.date).toLocaleDateString('en-GB')}
                    </td>
                    <td>
                      <span className={`student-payment-badge ${
                        item.status.toLowerCase()
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="student-payment-view-btn"
                        onClick={() => setSelectedPayment(item)}
                      >
                        View Receipt
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="student-payment-empty">
                    No payment records found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <div className="student-payment-footer">
          Showing {filteredPayments.length} of {payments.length} records
        </div>

      </div>

      {/* Receipt Modal */}

      {selectedPayment && (
        <div
          className="student-payment-modal-overlay"
          onClick={() => setSelectedPayment(null)}
        >
          <div
            className="student-payment-modal"
            onClick={e => e.stopPropagation()}
          >

            <div className="student-payment-modal-header">
              <h2>Payment Details</h2>
              <button onClick={() => setSelectedPayment(null)}>
                ×
              </button>
            </div>

            <div className="student-payment-receipt">
              <div className="student-receipt-logo">STM</div>
              <h3>Smart Tuition Manager</h3>
              <p>Payment Record</p>

              <div className="student-receipt-divider"></div>

              <div className="student-receipt-row">
                <span>Payment ID</span>
                <strong>{selectedPayment.id}</strong>
              </div>

              <div className="student-receipt-row">
                <span>Subject</span>
                <strong>{selectedPayment.subject}</strong>
              </div>

              <div className="student-receipt-row">
                <span>Teacher</span>
                <strong>{selectedPayment.teacher}</strong>
              </div>

              <div className="student-receipt-row">
                <span>Month</span>
                <strong>{selectedPayment.month}</strong>
              </div>

              <div className="student-receipt-row">
                <span>Date</span>
                <strong>
                  {new Date(selectedPayment.date).toLocaleDateString('en-GB')}
                </strong>
              </div>

              <div className="student-receipt-row">
                <span>Status</span>
                <strong>{selectedPayment.status}</strong>
              </div>

              <div className="student-receipt-divider"></div>

              <div className="student-receipt-total">
                <span>Amount</span>
                <strong>
                  {formatCurrency(selectedPayment.amount)}
                </strong>
              </div>

              <p className="student-receipt-note">
                Demo payment record. This is not an official receipt.
              </p>
            </div>

            <button
              className="student-receipt-close-btn"
              onClick={() => setSelectedPayment(null)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  )
}

export default Payments
