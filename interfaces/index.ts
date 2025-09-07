export interface PropertyProps {
	name: string;
	id: number;
	address: {
		state: string;
		city: string;
		country: string;
	};
	rating: number;
	category: Array<string>;
	price: number;
	offers: {
		bed: string;
		shower: string;
		occupants: string;
	};
	image: string;
	discount?: string;
}

export interface bookingDetailsProps {
	propertyName: string;
	price: number;
	bookingFee: number;
	totalNights: number;
	startDate: string;
}
