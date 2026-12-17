import { axiosSecure } from '../../api/axios';

export const fetchPaymentHistory = async (email: string) => {
  const res = await axiosSecure.get(`/payments?email=${email}`);
  return Array.isArray(res.data.data) ? res.data.data : [];
};

export const fetchRiderCashouts = async (email: string) => {
  const res = await axiosSecure.get(`/cashouts?rider_email=${email}`);
  return res.data;
};

export const requestCashout = async (parcelId: string) => {
  const res = await axiosSecure.post('/rider/cashout', { parcelId });
  return res.data;
};

export const requestRiderPayout = async (amount: number, idempotencyKey: string) => {
  const res = await axiosSecure.post(
    '/riders/payout',
    { amount },
    {
      headers: {
        'Idempotency-Key': idempotencyKey,
      },
    },
  );
  return res.data;
};
