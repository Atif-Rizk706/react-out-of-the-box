import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, CheckCircle2, Copy, Home, X } from "lucide-react";
import toast from "react-hot-toast";
import "./OrderSuccessModal.scss";

/**
 * Confirmation modal shown after an order is placed, displaying the order ID and summary.
 */
const OrderSuccessModal = ({ isOpen, orderData, onClose }) => {
    const { t } = useTranslation();
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    useEffect(() => {
        if (!copied) return;
        const timer = setTimeout(() => setCopied(false), 2000);
        return () => clearTimeout(timer);
    }, [copied]);

    if (!isOpen || !orderData) {
        return null;
    }

    const hasOrderId =
        orderData.id !== null &&
        orderData.id !== undefined &&
        String(orderData.id).trim() !== "";

    const handleCopyOrderId = async () => {
        if (!hasOrderId) return;

        try {
            await navigator.clipboard.writeText(String(orderData.id));
            setCopied(true);
            toast.success(t("copied"));
        } catch {
            toast.error(t("unexpected_error"));
        }
    };

    return (
        <div
            className="order-success-overlay"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-success-title"
        >
            <div className="order-success-modal" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    className="close-btn"
                    onClick={onClose}
                    aria-label={t("back_to_home")}
                >
                    <X size={20} />
                </button>

                <div className="success-icon">
                    <CheckCircle2 size={48} />
                </div>

                <h2 id="order-success-title">{t("order_placed_success")}</h2>
                <p className="success-desc">{t("order_success_desc")}</p>

                {hasOrderId && (
                    <div className="order-id-box">
                        <span className="order-id-label">{t("order_number")}</span>
                        <div className="order-id-value-row">
                            <strong className="order-id-value" dir="ltr">
                                #{orderData.id}
                            </strong>
                            <button
                                type="button"
                                className="copy-id-btn"
                                onClick={handleCopyOrderId}
                                title={t("copy_order_id")}
                                aria-label={t("copy_order_id")}
                            >
                                {copied ? <Check size={16} /> : <Copy size={16} />}
                                <span>{copied ? t("copied") : t("copy_order_id")}</span>
                            </button>
                        </div>
                    </div>
                )}

                <div className="order-summary">
                    {orderData.productName && (
                        <div className="summary-row">
                            <span>{t("product_name")}</span>
                            <strong>{orderData.productName}</strong>
                        </div>
                    )}

                    {orderData.quantity !== null && orderData.quantity !== undefined && (
                        <div className="summary-row">
                            <span>{t("quantity")}</span>
                            <strong>{orderData.quantity}</strong>
                        </div>
                    )}

                    {orderData.total !== null && orderData.total !== undefined && (
                        <div className="summary-row total-row">
                            <span>{t("total")}</span>
                            <strong>{orderData.total} EGP</strong>
                        </div>
                    )}
                </div>

                <button type="button" className="home-btn" onClick={onClose}>
                    <Home size={18} />
                    <span>{t("back_to_home")}</span>
                </button>
            </div>
        </div>
    );
};

export default OrderSuccessModal;
