import type { OrderDetails } from '../../types';
import { simulateNetworkLag } from '../api/client';

export const orderService = {
  /**
   * Submits a checkout order to the server
   */
  submitOrder: async (orderDetails: OrderDetails): Promise<{ success: boolean; orderId: string }> => {
    // Validate request
    if (!orderDetails.items || orderDetails.items.length === 0) {
      throw new Error('Cannot place an empty order.');
    }
    if (!orderDetails.shippingInfo.fullName || !orderDetails.shippingInfo.email) {
      throw new Error('Missing shipping details.');
    }

    // Simulate database write & payment processing
    const result = {
      success: true,
      orderId: `CT-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    return simulateNetworkLag(result, 1500); // 1.5s delay to show loading spinners on payment submission
  },
};
