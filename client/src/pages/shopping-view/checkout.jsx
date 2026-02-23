import Address from '@/components/shopping-view/address';
import img from '../../assets/account.jpg';
import { useDispatch, useSelector } from 'react-redux';
import UserCartItemsContent from '@/components/shopping-view/cart-items-content';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { createNewOrder } from '@/store/shop/order-slice';
import { Navigate, useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';
import { handleContactSupplier } from '@/utils/contactS';
import { useEffect } from 'react';
import { fetchAllAddresses } from '@/store/shop/address-slice';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import { useTranslation } from 'react-i18next';

function ShoppingCheckout() {
	const { cartItems } = useSelector((state) => state.shopCart);
	const { user } = useSelector((state) => state.auth);
	const { approvalURL } = useSelector((state) => state.shopOrder);
	const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
	const [isPaymentStart, setIsPaymemntStart] = useState(false);
	const [showAddressForm, setShowAddressForm] = useState(false);
	const [isPlacingOrder, setIsPlacingOrder] = useState(false);

	const [showAddressModal, setShowAddressModal] = useState(false);
	const { addressList } = useSelector((state) => state.shopAddress);
	const navigate = useNavigate();

	const dispatch = useDispatch();
	const { toast } = useToast();

	const { t } = useTranslation();

	useEffect(() => {
		dispatch(fetchAllAddresses(user?.id));
	}, []);
	useEffect(() => {
		if (!currentSelectedAddress && addressList?.length > 0) {
			setCurrentSelectedAddress(addressList[0]);
		}
	}, [addressList]);

	const totalCartAmount =
		cartItems && cartItems.items && cartItems.items.length > 0
			? cartItems.items.reduce(
					(sum, currentItem) =>
						sum +
						(currentItem?.salePrice > 0
							? currentItem?.salePrice
							: currentItem?.price) *
							currentItem?.quantity,
					0,
			  )
			: 0;

	async function handleInitiatePaypalPayment() {
		if (cartItems.length === 0) {
			toast({ title: t('cart_empty'), variant: 'destructive' });
			return;
		}
		if (currentSelectedAddress === null) {
			toast({ title: t('address_required'), variant: 'destructive' });
			return;
		}
		setIsPlacingOrder(true);

		const orderData = {
			userId: user?.id,
			cartId: cartItems?._id,
			cartItems: cartItems.items.map((singleCartItem) => ({
				productId: singleCartItem?.productId,
				title: singleCartItem?.title,
				image: singleCartItem?.image[0],
				price:
					singleCartItem?.salePrice > 0
						? singleCartItem?.salePrice
						: singleCartItem?.price,
				quantity: singleCartItem?.quantity,
				owner: singleCartItem?.owner,
			})),
			addressInfo: {
				addressId: currentSelectedAddress?._id,
				address: currentSelectedAddress?.address,
				city: currentSelectedAddress?.city,
				pincode: currentSelectedAddress?.pincode,
				phone: currentSelectedAddress?.phone,
				notes: currentSelectedAddress?.notes,
			},
			orderStatus: 'pending',
			paymentMethod: 'paypal',
			paymentStatus: 'pending',
			totalAmount: totalCartAmount,
			orderDate: new Date(),
			orderUpdateDate: new Date(),
			paymentId: '',
			payerId: '',
		};

		const result = await dispatch(createNewOrder(orderData));
		if (result?.payload?.success) {
			toast({ title: t('order_processing') });
			setIsPaymemntStart(true);
			return navigate(`/shop/order-success/${result.payload.orderId}`);
		} else {
			toast({ title: t('order_failed'), variant: 'destructive' });
			setIsPaymemntStart(false);
		}

		setIsPlacingOrder(false);
	}

	if (approvalURL) {
		window.location.href = approvalURL;
	}

	return (
		<>
			<div className="flex flex-col">
				<div className="relative h-[300px] w-full overflow-hidden">
					<img
						src={img}
						className="h-full w-full object-cover object-center"
					/>
				</div>
				<div className="max-w-7xl mx-auto mt-10 px-5">
					<h1 className="text-3xl font-bold mb-8 text-gray-900">
						{' '}
						{t('checkout')}
					</h1>

					<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
						{/* LEFT — ORDER ITEMS */}
						<div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
							<div className="flex items-center justify-between mb-6">
								<h2 className="text-2xl font-semibold text-gray-900 flex items-center gap-2">
									🛒 {t('order_items')}
								</h2>
							</div>

							<div className="max-h-[500px] overflow-y-auto pr-2 custom-scrollbar space-y-6">
								{cartItems?.items?.length > 0 &&
									cartItems.items.map((item) => (
										<div
											key={item.productId}
											className="border border-gray-200 rounded-xl p-4 shadow-xs hover:shadow-md transition-all duration-200"
										>
											<UserCartItemsContent cartItem={item} />
										</div>
									))}
							</div>
						</div>

						{/* RIGHT — ORDER SUMMARY & PAYMENT */}
						<div className="bg-white rounded-2xl border border-gray-200 shadow-md p-6 h-fit sticky top-10 space-y-6">
							<h2 className="text-2xl font-semibold text-gray-900">
								{t('order_summary')}
							</h2>

							{/* Delivery Address Section */}
							<div className="bg-gray-50 p-4 rounded-xl border border-gray-300">
								{addressList?.length > 0 ? (
									// Show first or selected address
									<div className="space-y-1">
										<p className="font-medium text-gray-800">
											{currentSelectedAddress?.address ||
												addressList[0].address}
										</p>

										<p className="text-sm text-gray-600">
											{currentSelectedAddress?.city || addressList[0].city},
											{currentSelectedAddress?.pincode ||
												addressList[0].pincode}
										</p>

										<p className="text-sm text-gray-600">
											📞 {currentSelectedAddress?.phone || addressList[0].phone}
										</p>

										<button
											onClick={() => setShowAddressModal(true)}
											className="mt-3 w-full border border-gray-300 py-2 rounded-lg text-gray-800 hover:bg-gray-100 transition"
										>
											{t('change_address')}
										</button>
									</div>
								) : (
									<button
										onClick={() => setShowAddressModal(true)}
										className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
									>
										+ {t('add_delivery_address')}
									</button>
								)}
							</div>

							{/* TOTAL */}
							<div className="flex justify-between items-center bg-gray-50 rounded-xl px-5 py-4 border border-gray-200">
								<span className="text-lg font-medium text-gray-700">
									{t('total')}
								</span>
								<span className="text-3xl font-extrabold text-green-700">
									${totalCartAmount}
								</span>
							</div>

							{/* PayPal */}
							<Button
								onClick={handleInitiatePaypalPayment}
								disabled={isPlacingOrder}
								className="w-full h-14 text-lg tracking-wide font-bold 
        bg-[#FFC439] hover:bg-[#E0AC2E] text-black rounded-xl shadow-md 
        hover:shadow-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed"
							>
								{isPlacingOrder ? t('processing') : t('place_order')}
							</Button>

							{/* Contact Supplier */}
							<Button
								onClick={() => {
									if (cartItems?.items?.length > 0) {
										handleContactSupplier(cartItems.items[0]);
									}
								}}
								className="w-full h-14 text-lg tracking-wide font-semibold bg-green-600 hover:bg-green-700 text-white rounded-xl shadow-md hover:shadow-lg transition-all"
							>
								{t('contact_supplier')}
							</Button>

							{/* Protection Box */}
							<div className="p-4 bg-gray-50 border border-gray-200 rounded-xl flex items-center gap-3">
								<span className="text-green-600 text-3xl">🛡️</span>
								<p className="text-sm text-gray-700">
									{t('checkout_secure_msg')}
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
			<Dialog
				open={showAddressModal}
				onOpenChange={setShowAddressModal}
			>
				<DialogContent className="max-w-xl p-6 my-8 rounded-2xl">
					<DialogHeader>
						<DialogTitle className="text-2xl font-semibold">
							Select / Add Delivery Address
						</DialogTitle>
					</DialogHeader>

					<div className="mt-4">
						<Address
							selectedId={currentSelectedAddress?._id}
							setCurrentSelectedAddress={(val) => {
								setCurrentSelectedAddress(val);
								setShowAddressModal(false);
							}}
						/>
					</div>
				</DialogContent>
			</Dialog>
		</>
	);
}

export default ShoppingCheckout;
