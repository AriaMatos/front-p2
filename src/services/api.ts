// Simulando los datos de los negocios
interface Business {
  id: string;
  displayName: string;
  description: string;
  services: { price: number; name: string }[];
}

const mockBusinesses: Business[] = [
  {
    id: '1',
    displayName: 'Estética Glamour',
    description: 'Servicios de estética para todo tipo de piel.',
    services: [
      { name: 'Manicura', price: 20 },
      { name: 'Pedicura', price: 25 },
    ],
  },
  {
    id: '2',
    displayName: 'Salud y Bienestar',
    description: 'Servicios de salud y bienestar personal.',
    services: [
      { name: 'Masaje relajante', price: 40 },
      { name: 'Yoga', price: 30 },
    ],
  },
];

// Simulando la llamada a la API para obtener negocios
export const getBusinesses = async (): Promise<Business[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockBusinesses);
    }, 1000); // Simula un retraso de 1 segundo
  });
};

// Simulando la llamada a la API para obtener servicios de un negocio específico
export const getBusinessServices = async (businessId: string): Promise<any> => {
  const business = mockBusinesses.find((b) => b.id === businessId);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(business?.services || []);
    }, 1000);
  });
};
