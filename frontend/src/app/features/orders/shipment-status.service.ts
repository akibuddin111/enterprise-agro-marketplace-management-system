import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShipmentStatusService {
  private apiUrl = '/api/shipments';

  constructor(private http: HttpClient) {}

  /**
   * Mark shipment as READY_TO_PICK (PENDING → READY_TO_PICK)
   */
  markAsReadyToPick(shipmentId: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${shipmentId}/status`, {
      action: 'MARK_AS_READY_TO_PICK'
    });
  }

  /**
   * Mark shipment as PICKED (READY_TO_PICK → PICKED)
   */
  markAsPicked(shipmentId: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${shipmentId}/status`, {
      action: 'MARK_AS_PICKED'
    });
  }

  /**
   * Mark shipment as PACKED (PICKED → PACKED)
   */
  markAsPacked(shipmentId: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${shipmentId}/status`, {
      action: 'MARK_AS_PACKED'
    });
  }

  /**
   * Dispatch shipment (PACKED → DISPATCHED)
   * Requires courier assignment and tracking number
   */
  dispatchShipment(shipmentId: number, dispatchData: {
    courierId?: number;
    courierName?: string;
    trackingNumber?: string;
    estimatedDeliveryDate?: string;
    notes?: string;
  }): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${shipmentId}/status`, {
      action: 'DISPATCH',
      ...dispatchData
    });
  }

  /**
   * Mark shipment as IN_TRANSIT (DISPATCHED → IN_TRANSIT)
   */
  markAsInTransit(shipmentId: number, remarks?: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${shipmentId}/status`, {
      action: 'MARK_AS_IN_TRANSIT',
      remarks
    });
  }

  /**
   * Mark shipment as DELIVERED (IN_TRANSIT → DELIVERED)
   */
  markAsDelivered(shipmentId: number, deliveryData: {
    deliveredDate?: string;
    notes?: string;
    receivedBy?: string;
    condition?: string;
  }): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${shipmentId}/status`, {
      action: 'MARK_AS_DELIVERED',
      ...deliveryData
    });
  }

  /**
   * Process return shipment (any status → RETURNED)
   */
  processReturn(shipmentId: number, returnData: {
    returnReason: string;
    returnDate?: string;
    notes?: string;
  }): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${shipmentId}/status`, {
      action: 'PROCESS_RETURN',
      ...returnData
    });
  }

  /**
   * Cancel shipment (PENDING/READY_TO_PICK/PICKED → CANCELLED)
   */
  cancelShipment(shipmentId: number, reason?: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${shipmentId}/status`, {
      action: 'CANCEL',
      reason
    });
  }

  /**
   * Update tracking information
   */
  updateTracking(shipmentId: number, trackingData: {
    currentStatus: string;
    currentLocation?: string;
    remarks?: string;
  }): Observable<any> {
    return this.http.post(`${this.apiUrl}/${shipmentId}/tracking`, trackingData);
  }

  /**
   * Get shipment tracking history
   */
  getTrackingHistory(shipmentId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${shipmentId}/tracking`);
  }

  /**
   * Get available couriers
   */
  getAvailableCouriers(): Observable<any[]> {
    return this.http.get<any[]>('/api/couriers');
  }
}
