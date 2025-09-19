
import React, { createContext, useState, useContext, ReactNode } from 'react';

// --- Type Definitions ---

interface User {
  username: string;
}

interface TourPackage {
  id: string;
  name: string;
  destination: string;
  organizerName: string;
  members: string[];
  inviteCode: string;
  gallery: string[];
  tripType: 'friends' | 'family' | 'school';
  schoolName?: string;
}

interface TripPlan {
  packageId: string;
  source: string;
  destination: string;
  plan: {
    distance: string;
    duration: string;
    cost: string;
    itinerary: string;
  };
}

interface Expense {
  id: string;
  type: 'Travel' | 'Food' | 'Hotel' | 'Tickets' | 'Misc';
  amount: number;
  date: string;
  tourId?: string;
  submittedBy: string;
}

// --- Context Interface ---

interface TourContextType {
  user: User | null;
  tours: TourPackage[];
  tripPlans: TripPlan[];
  expenses: Expense[];
  login: (username: string, paasword: string) => void;
  addTour: (tour: Omit<TourPackage, 'id' | 'organizerName' | 'members' | 'inviteCode' | 'gallery'>) => void;
  joinTour: (inviteCode: string) => void;
  addTripPlan: (plan: Omit<TripPlan, 'plan'> & { plan?: TripPlan['plan'] }) => void;
  addExpense: (expense: Omit<Expense, 'id' | 'submittedBy'>) => void;
}

// --- Context Creation ---

const TourContext = createContext<TourContextType | undefined>(undefined);

// --- Mock Data ---

const MOCK_USERS = {
  Arun: '123',
  Priya: '456',
  Ravi: '789',
};

const MOCK_TOURS: TourPackage[] = [
  {
    id: 'tour1',
    name: 'Himalayan Adventure',
    destination: 'Manali',
    organizerName: 'Arun',
    members: ['Arun', 'Priya'],
    inviteCode: 'ABCDE',
    gallery: [],
    tripType: 'friends',
  },
];

// --- Provider Component ---

export const TourProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [tours, setTours] = useState<TourPackage[]>(MOCK_TOURS);
  const [tripPlans, setTripPlans] = useState<TripPlan[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const login = (username: string, password) => {
    if (MOCK_USERS[username] === password) {
      setUser({ username });
    }
  };

  const addTour = (tourData: Omit<TourPackage, 'id' | 'organizerName' | 'members' | 'inviteCode' | 'gallery'>) => {
    if (!user) return;
    const newTour: TourPackage = {
      ...tourData,
      id: Math.random().toString(36).substr(2, 9),
      organizerName: user.username,
      members: [user.username],
      inviteCode: Math.random().toString(36).substr(2, 6),
      gallery: [],
    };
    setTours(prev => [...prev, newTour]);
  };

  const joinTour = (inviteCode: string) => {
    if (!user) return;
    const tour = tours.find(t => t.inviteCode === inviteCode);
    if (tour && !tour.members.includes(user.username)) {
      const updatedTour = { ...tour, members: [...tour.members, user.username] };
      setTours(prev => prev.map(t => (t.id === updatedTour.id ? updatedTour : t)));
    }
  };

  const addTripPlan = (planData: Omit<TripPlan, 'plan'> & { plan?: TripPlan['plan'] }) => {
    const newPlan: TripPlan = {
      ...planData,
      plan: planData.plan || {
        distance: '1000 km',
        duration: '2 days',
        cost: '$500',
        itinerary: 'Day 1: ...\nDay 2: ...',
      },
    };
    setTripPlans(prev => [...prev, newPlan]);
  };

  const addExpense = (expenseData: Omit<Expense, 'id' | 'submittedBy'>) => {
    if (!user) return;
    const newExpense: Expense = {
      ...expenseData,
      id: Math.random().toString(36).substr(2, 9),
      submittedBy: user.username,
    };
    setExpenses(prev => [...prev, newExpense]);
  };

  return (
    <TourContext.Provider value={{ user, tours, tripPlans, expenses, login, addTour, joinTour, addTripPlan, addExpense }}>
      {children}
    </TourContext.Provider>
  );
};

// --- Custom Hook ---

export const useTour = () => {
  const context = useContext(TourContext);
  if (context === undefined) {
    throw new Error('useTour must be used within a TourProvider');
  }
  return context;
};
