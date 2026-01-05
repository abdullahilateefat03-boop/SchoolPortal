import { CreditCard } from "lucide-react";
import "../../Components/Admin/Statcard.css";

const PaymentAmountCard = ({ title, amount }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className="stat-card-icon success">
          <CreditCard size={20} />
        </div>
      </div>

      <div className="stat-card-body">
        <span className="stat-card-title">{title}</span>
        <h2 className="stat-card-value">
          ₦{amount.toLocaleString()}
        </h2>
      </div>
    </div>
  );
};

export default PaymentAmountCard;
