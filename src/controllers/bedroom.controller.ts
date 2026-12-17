import { Request, Response, NextFunction } from 'express';
import { BedroomService } from '../services/bedroom.service';
import { AvailableBedroomRequest, AvailableBedroomRequestByType, CreateBedroomRequest } from '../types/bedroom.types';
import { BedroomType, BedroomTypeResponse, SpecificBedroomType } from '../types/bedroomType.types';

const bedroomService = new BedroomService();

export class BedRommController {
  getAllBedrooms = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    
    try {
      const bedrooms = await bedroomService.getAllBedrooms();
      res.status(200).json(bedrooms);
    } catch (error) {
      next(error);
    }
  };

  getAllAvailableBedroom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const availableBedroomRequest : AvailableBedroomRequest = req.body ;
    try {
      const bedrooms = await bedroomService.getAllAvailableBedroom(availableBedroomRequest);

      res.status(200).json(bedrooms);
    } catch (error) {
      next(error);
    }
  };

  getAllAvailableBedroomByType = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const availableBedroomRequestByType : AvailableBedroomRequestByType = req.body ;
    try {
      const bedrooms = await bedroomService.getAllAvailableBedroomByType(availableBedroomRequestByType);

      res.status(200).json(bedrooms);
    } catch (error) {
      next(error);
    }
  };

  getAllAvailableBedroomForQuadrivago = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const availableBedroomRequest : AvailableBedroomRequest = req.body;
    try {
      const bedrooms = await bedroomService.getAllAvailableBedroomForQuadrivago(availableBedroomRequest);

      res.status(200).json(bedrooms);
    } catch (error) {
      next(error);
    }
  };

  getBedroomsByType = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    
    const bedroomType : SpecificBedroomType = req.body;

    try {
      const bedrooms = await bedroomService.getBedroomsByType(bedroomType.id);
      res.status(200).json(bedrooms);
    } catch (error) {
      next(error);
    }
  };

  createBedroom = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const bedroomRequest : CreateBedroomRequest = req.body;
    
    try {
      const bedroom = await bedroomService.createBedroom(bedroomRequest);

      res.status(201).json(bedroom);
    } catch (error) {
      next(error);
    }
  };

  getAllBedroomTypes = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const bedroomTypes = await bedroomService.getAllBedroomTypes();
      res.status(200).json(bedroomTypes);
    } catch (error) {
      next(error);
    }
  };

  getBedroomType = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id  = String(req.query.bedroomTypeId);

      const bedroomType = await bedroomService.getBedroomTypeById(id);
      res.status(200).json(bedroomType);
    } catch (error) {
      next(error);
    }
  };

  getAllBedTypes = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const bedTypes = await bedroomService.getAllBedTypes();
      res.status(200).json(bedTypes);
    } catch (error) {
      next(error);
    }
  };
}