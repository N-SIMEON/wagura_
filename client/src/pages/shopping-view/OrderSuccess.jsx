import { Link, useParams } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function OrderSuccess() {
  const { orderId } = useParams();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-10">
      <div className="bg-white shadow-lg rounded-3xl p-10 max-w-xl w-full text-center border border-gray-200">

        <div className="flex justify-center mb-6">
          <CheckCircle className="text-green-600" size={90} />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          {t("order_success.title")}
        </h1>

        <p className="text-gray-600 text-lg">
          {t("order_success.subtitle")}
        </p>

        {/* Order ID */}

        {/* Buttons */}
        <div className="mt-8 space-y-4">
          <Link
            to="/my-orders"
            className="block w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition"
          >
            {t("order_success.view_orders")}
          </Link>

          <Link
            to="/"
            className="block w-full py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition"
          >
            {t("order_success.continue_shopping")}
          </Link>
        </div>
      </div>
    </div>
  );
}
