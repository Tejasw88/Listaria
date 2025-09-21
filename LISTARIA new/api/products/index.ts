import { NextApiRequest, NextApiResponse } from 'next';
import { getProductsCollection } from '@/lib/mongodb';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'GET') {
    try {
      const productsCollection = await getProductsCollection();
      const { page = 1, limit = 12, category = '', search = '' } = req.query;
      
      const skip = (Number(page) - 1) * Number(limit);
      
      let query = { status: 'active' };
      
      if (category) {
        query = { ...query, category };
      }
      
      if (search) {
        query = {
          ...query,
          $or: [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
          ],
        };
      }
      
      const products = await productsCollection
        .find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .toArray();
      
      const total = await productsCollection.countDocuments(query);
      
      res.status(200).json({
        success: true,
        data: {
          products,
          pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit)),
          },
        },
      });
    } catch (error) {
      console.error('Error fetching products:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch products',
      });
    }
  } else if (req.method === 'POST') {
    try {
      const productsCollection = await getProductsCollection();
      const productData = req.body;
      
      // Add timestamps
      productData.createdAt = new Date();
      productData.updatedAt = new Date();
      productData.status = 'active';
      
      const result = await productsCollection.insertOne(productData);
      
      res.status(201).json({
        success: true,
        data: {
          id: result.insertedId,
          ...productData,
        },
      });
    } catch (error) {
      console.error('Error creating product:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to create product',
      });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).json({ success: false, error: 'Method not allowed' });
  }
};

export default handler;
