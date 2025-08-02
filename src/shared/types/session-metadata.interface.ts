interface ILocationInfo {
	country: string;
	city: string;
	latitude: number;
	longitude: number;
}

interface IDeviceInfo {
	browser: string;
	os: string;
	type: string;
}

export interface ISessionMetadata {
	id: string;
	createdAt: string;
	metadata: {
		ip: string
		location: ILocationInfo;
		device: IDeviceInfo;
	};
}
