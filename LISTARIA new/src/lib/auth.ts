import { NextApiRequest, NextApiResponse } from 'next';
import { getCurrentUser } from './supabaseClient';
import { getUsersCollection } from './mongodb';
import { USER_ROLES } from '@/utils/constants';

// User interface
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  profile?: {
    phone?: string;
    address?: string;
    bio?: string;
  };
}

// Auth middleware for API routes
export const withAuth = (handler: (req: NextApiRequest, res: NextApiResponse, user: User) => Promise<void>) => {
  return async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const user = await getCurrentUser();
      if (!user) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      // Get user from MongoDB
      const usersCollection = await getUsersCollection();
      const dbUser = await usersCollection.findOne({ id: user.id });
      
      if (!dbUser) {
        return res.status(401).json({ error: 'User not found' });
      }

      if (!dbUser.isActive) {
        return res.status(403).json({ error: 'Account is deactivated' });
      }

      await handler(req, res, dbUser);
    } catch (error) {
      console.error('Auth error:', error);
      return res.status(401).json({ error: 'Unauthorized' });
    }
  };
};

// Admin middleware
export const withAdmin = (handler: (req: NextApiRequest, res: NextApiResponse, user: User) => Promise<void>) => {
  return withAuth(async (req, res, user) => {
    if (user.role !== USER_ROLES.ADMIN) {
      return res.status(403).json({ error: 'Admin access required' });
    }
    await handler(req, res, user);
  });
};

// Moderator middleware
export const withModerator = (handler: (req: NextApiRequest, res: NextApiResponse, user: User) => Promise<void>) => {
  return withAuth(async (req, res, user) => {
    if (user.role !== USER_ROLES.ADMIN && user.role !== USER_ROLES.MODERATOR) {
      return res.status(403).json({ error: 'Moderator access required' });
    }
    await handler(req, res, user);
  });
};

// Check if user has permission
export const hasPermission = (user: User, requiredRole: string): boolean => {
  const roleHierarchy = {
    [USER_ROLES.USER]: 1,
    [USER_ROLES.MODERATOR]: 2,
    [USER_ROLES.ADMIN]: 3,
  };

  const userLevel = roleHierarchy[user.role as keyof typeof roleHierarchy] || 0;
  const requiredLevel = roleHierarchy[requiredRole as keyof typeof roleHierarchy] || 0;

  return userLevel >= requiredLevel;
};

// Create or update user in MongoDB
export const createOrUpdateUser = async (supabaseUser: any): Promise<User> => {
  const usersCollection = await getUsersCollection();
  
  const userData = {
    id: supabaseUser.id,
    email: supabaseUser.email,
    name: supabaseUser.user_metadata?.full_name || supabaseUser.email?.split('@')[0] || 'User',
    avatar: supabaseUser.user_metadata?.avatar_url,
    role: USER_ROLES.USER,
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true,
    profile: {
      phone: supabaseUser.user_metadata?.phone,
      address: supabaseUser.user_metadata?.address,
      bio: supabaseUser.user_metadata?.bio,
    },
  };

  const existingUser = await usersCollection.findOne({ id: supabaseUser.id });
  
  if (existingUser) {
    // Update existing user
    await usersCollection.updateOne(
      { id: supabaseUser.id },
      {
        $set: {
          ...userData,
          createdAt: existingUser.createdAt, // Preserve original creation date
        },
      }
    );
    return { ...existingUser, ...userData, createdAt: existingUser.createdAt };
  } else {
    // Create new user
    await usersCollection.insertOne(userData);
    return userData;
  }
};

// Get user by ID
export const getUserById = async (userId: string): Promise<User | null> => {
  const usersCollection = await getUsersCollection();
  return await usersCollection.findOne({ id: userId });
};

// Update user role
export const updateUserRole = async (userId: string, role: string): Promise<boolean> => {
  try {
    const usersCollection = await getUsersCollection();
    await usersCollection.updateOne(
      { id: userId },
      { $set: { role, updatedAt: new Date() } }
    );
    return true;
  } catch (error) {
    console.error('Error updating user role:', error);
    return false;
  }
};

// Deactivate user
export const deactivateUser = async (userId: string): Promise<boolean> => {
  try {
    const usersCollection = await getUsersCollection();
    await usersCollection.updateOne(
      { id: userId },
      { $set: { isActive: false, updatedAt: new Date() } }
    );
    return true;
  } catch (error) {
    console.error('Error deactivating user:', error);
    return false;
  }
};

// Activate user
export const activateUser = async (userId: string): Promise<boolean> => {
  try {
    const usersCollection = await getUsersCollection();
    await usersCollection.updateOne(
      { id: userId },
      { $set: { isActive: true, updatedAt: new Date() } }
    );
    return true;
  } catch (error) {
    console.error('Error activating user:', error);
    return false;
  }
};
