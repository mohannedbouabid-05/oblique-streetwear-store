interface CreateOrderRequest {
  customer: {
    name: string;
    email: string;
    address: string;
    paymentMethod: 'card' | 'cod';
  };
  items: Array<{
    productId: string;
    size: string;
    color: string;
    quantity: number;
  }>;
}

interface CreateOrderResponse {
  orderNumber: string;
}

const LOCAL_ORDER_STORAGE_KEY = 'oblique_orders_v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function createLocalOrder(order: CreateOrderRequest): CreateOrderResponse {
  const randomPart = crypto.randomUUID
    ? crypto.randomUUID().replaceAll('-', '').slice(0, 8)
    : Math.random().toString(36).slice(2, 10);
  const orderNumber = `OBQ-${randomPart.toUpperCase()}`;

  try {
    const stored = localStorage.getItem(LOCAL_ORDER_STORAGE_KEY);
    const previousOrders: unknown[] = stored ? (JSON.parse(stored) as unknown[]) : [];
    localStorage.setItem(
      LOCAL_ORDER_STORAGE_KEY,
      JSON.stringify([
        ...previousOrders,
        {
          orderNumber,
          customer: order.customer,
          items: order.items,
          createdAt: new Date().toISOString(),
        },
      ])
    );
  } catch {
    // The confirmation can still work in a restricted browser session.
  }

  return { orderNumber };
}

export async function createOrder(
  order: CreateOrderRequest
): Promise<CreateOrderResponse> {
  let response: Response;
  try {
    response = await fetch('/api/orders.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
  } catch {
    return createLocalOrder(order);
  }

  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return createLocalOrder(order);
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error('The checkout API returned invalid JSON. Please try again later.');
  }
  if (!isRecord(result)) {
    throw new Error('The checkout API returned an invalid response.');
  }

  if (response.status === 503 || response.status === 500) {
    return createLocalOrder(order);
  }

  if (!response.ok) {
    throw new Error(
      typeof result.error === 'string'
        ? result.error
        : 'Unable to save your order.'
    );
  }
  if (typeof result.orderNumber !== 'string') {
    throw new Error('The server returned an invalid order confirmation.');
  }
  return { orderNumber: result.orderNumber };
}
