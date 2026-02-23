import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '../ui/select';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { useState } from 'react';

function CommonForm({
	formControls,
	formData,
	setFormData,
	onSubmit,
	buttonText,
	isBtnDisabled,
}) {
	const [showPassword, setShowPassword] = useState(false);

	function renderInputsByComponentType(getControlItem) {
		let element = null;
		const value = formData[getControlItem.name] || '';

		switch (getControlItem.componentType) {
			case 'input':
				element = (
					<div className="relative">
						<Input
							name={getControlItem.name}
							placeholder={getControlItem.placeholder}
							id={getControlItem.name}
							type={
								getControlItem.type === 'password'
									? showPassword
										? 'text'
										: 'password'
									: getControlItem.type
							}
							value={value}
							onChange={(event) =>
								setFormData({
									...formData,
									[getControlItem.name]: event.target.value,
								})
							}
						/>

						{getControlItem.type === 'password' && (
							<button
								type="button"
								className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900"
								onClick={() => setShowPassword(!showPassword)}
							>
								{showPassword ? '🙈' : '👁️'}
							</button>
						)}
					</div>
				);
				break;

			case 'select':
				element = (
					<Select
						onValueChange={(value) =>
							setFormData({
								...formData,
								[getControlItem.name]: value,
							})
						}
						value={value}
					>
						<SelectTrigger className="w-full">
							<SelectValue placeholder={getControlItem.label} />
						</SelectTrigger>
						<SelectContent>
							{getControlItem.options && getControlItem.options.length > 0
								? getControlItem.options.map((optionItem) => (
										<SelectItem
											key={optionItem.id}
											value={optionItem.id}
										>
											{optionItem.label}
										</SelectItem>
								  ))
								: null}
						</SelectContent>
					</Select>
				);

				break;
			case 'textarea':
				element = (
					<Textarea
						name={getControlItem.name}
						placeholder={getControlItem.placeholder}
						id={getControlItem.id}
						value={value}
						onChange={(event) =>
							setFormData({
								...formData,
								[getControlItem.name]: event.target.value,
							})
						}
					/>
				);

				break;

			default:
				element = (
					<Input
						name={getControlItem.name}
						placeholder={getControlItem.placeholder}
						id={getControlItem.name}
						type={getControlItem.type}
						value={value}
						onChange={(event) =>
							setFormData({
								...formData,
								[getControlItem.name]: event.target.value,
							})
						}
					/>
				);
				break;
		}

		return element;
	}

	return (
		<form onSubmit={onSubmit}>
			<div className="flex flex-col gap-3">
				{formControls.map((controlItem) => (
					<div
						className="grid w-full gap-1.5"
						key={controlItem.name}
					>
						<Label className="mb-1">{controlItem.label}</Label>
						{renderInputsByComponentType(controlItem)}
					</div>
				))}
			</div>
			<Button
				disabled={isBtnDisabled}
				type="submit"
				className="mt-2 w-full flex items-center justify-center gap-2"
			>
				{isBtnDisabled && (
					<svg
						className="animate-spin h-5 w-5 text-white"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
					>
						<circle
							className="opacity-25"
							cx="12"
							cy="12"
							r="10"
							stroke="currentColor"
							strokeWidth="4"
						></circle>
						<path
							className="opacity-75"
							fill="currentColor"
							d="M4 12a8 8 0 018-8v8z"
						></path>
					</svg>
				)}
				{isBtnDisabled ? 'Please Wait' : buttonText || 'Submit'}
				{/* SUbmint */}
			</Button>
		</form>
	);
}

export default CommonForm;
