import { BedroomRepository } from '../repositories/bedroom.repository';
import { Bedroom, CreateBedroomRequest, BedroomResponse, AvailableBedroomRequest, AvailableBedroomRequestByType} from '../types/bedroom.types';
import { v4 as uuidv4 } from 'uuid';
import { BedroomType, BedroomTypeResponse } from '../types/bedroomType.types';
import { BedType } from '../types/bedType.types';

const bedroomRepository = new BedroomRepository();

export class BedroomService {
    async getAllBedrooms(): Promise<Bedroom[]> {
        return await bedroomRepository.getAllBedrooms();
    }

    async getAllAvailableBedroom(availableBedroomRequest: AvailableBedroomRequest): Promise<Bedroom[]> {
        const startDate = new Date(availableBedroomRequest.startDate);
        const endDate = new Date(availableBedroomRequest.endDate);

        return await bedroomRepository.getAllAvailableBedroom(startDate, endDate);
    }

    async getAllAvailableBedroomForQuadrivago(availableBedroomRequest: AvailableBedroomRequest): Promise<Bedroom[]> {
        const startDate = new Date(availableBedroomRequest.startDate);
        const endDate = new Date(availableBedroomRequest.endDate);

        return await bedroomRepository.getAllAvailableBedroomForQuadrivago(startDate, endDate);
    }

    async getAllAvailableBedroomByType(availableBedroomRequest: AvailableBedroomRequestByType): Promise<Bedroom[]> {
        const startDate = new Date(availableBedroomRequest.startDate);
        const endDate = new Date(availableBedroomRequest.endDate);
        const idBedroomType = availableBedroomRequest.idBedroomType;
        
        return await bedroomRepository.getAllAvailableBedroomByType(startDate, endDate, idBedroomType);
    }

    async getBedroomsByType(id: string): Promise<Bedroom[]> {
        return await bedroomRepository.getBedroomsByType(id);
    }

    async createBedroom(data: CreateBedroomRequest): Promise<BedroomResponse | null> {
        const now = new Date();
        const bedroom = {
            id: uuidv4(),
            bedroomNumber: data.bedroomNumber,
            bedroomType: data.bedroomType,
            description: data.description,
            nbMaxClients: data.nbMaxClients,
            sizeInMeterSquare: data.sizeInMeterSquare,
            bed1: data.bed1,
            bed2: data.bed2,
            price: data.price,
            hotelName: data.hotelName,
            createdAt: now,
            updatedAt: now
        }

        return await bedroomRepository.createBedroom(bedroom);
    }

    async getAllBedroomTypes(): Promise<BedroomType[]> {
        return await bedroomRepository.getAllBedroomTypes();
    }

    async getBedroomTypeById(id: string): Promise<BedroomType> {
        return await bedroomRepository.findBedroomTypeById(id);
    }

    async getAllBedTypes(): Promise<BedType[]> {
        return await bedroomRepository.getAllBedTypes();
    }


    
}