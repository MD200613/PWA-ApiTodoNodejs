export interface BedroomType {
    id: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface SpecificBedroomType {
    id: string;
}

export interface BedroomTypeResponse {
    id: string;
    description: string;
}