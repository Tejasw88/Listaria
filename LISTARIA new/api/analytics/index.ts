import { NextApiRequest, NextApiResponse } from 'next';
import { withAdmin } from '@/lib/auth';
import { getAnalyticsCollection, getUsersCollection, getProductsCollection, getOrdersCollection } from '@/lib/mongodb';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'GET') {
    try {
      const { period = '30d' } = req.query;
      
      // Calculate date range based on period
      const now = new Date();
      let startDate = new Date();
      
      switch (period) {
        case '7d':
          startDate.setDate(now.getDate() - 7);
          break;
        case '30d':
          startDate.setDate(now.getDate() - 30);
          break;
        case '90d':
          startDate.setDate(now.getDate() - 90);
          break;
        case '1y':
          startDate.setFullYear(now.getFullYear() - 1);
          break;
        default:
          startDate.setDate(now.getDate() - 30);
      }

      // Get collections
      const usersCollection = await getUsersCollection();
      const productsCollection = await getProductsCollection();
      const ordersCollection = await getOrdersCollection();
      const analyticsCollection = await getAnalyticsCollection();

      // Fetch analytics data
      const [
        totalUsers,
        activeUsers,
        newUsers,
        totalProducts,
        activeProducts,
        totalOrders,
        totalRevenue,
        categoryStats,
      ] = await Promise.all([
        usersCollection.countDocuments(),
        usersCollection.countDocuments({ 
          lastActive: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } 
        }),
        usersCollection.countDocuments({ 
          createdAt: { $gte: startDate } 
        }),
        productsCollection.countDocuments(),
        productsCollection.countDocuments({ status: 'active' }),
        ordersCollection.countDocuments({ 
          createdAt: { $gte: startDate } 
        }),
        ordersCollection.aggregate([
          { $match: { createdAt: { $gte: startDate }, status: 'completed' } },
          { $group: { _id: null, total: { $sum: '$total' } } }
        ]).toArray(),
        productsCollection.aggregate([
          { $group: { _id: '$category', count: { $sum: 1 } } }
        ]).toArray(),
      ]);

      const revenue = totalRevenue.length > 0 ? totalRevenue[0].total : 0;

      res.status(200).json({
        success: true,
        data: {
          overview: {
            totalUsers,
            activeUsers,
            newUsers,
            totalProducts,
            activeProducts,
            totalOrders,
            totalRevenue: revenue,
          },
          categories: categoryStats,
          period,
        },
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch analytics',
      });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).json({ success: false, error: 'Method not allowed' });
  }
};

export default withAdmin(handler);
