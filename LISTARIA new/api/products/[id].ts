import { NextApiRequest, NextApiResponse } from 'next';
import { ObjectId } from 'mongodb';
import { getProductsCollection } from '@/lib/mongodb';

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { id } = req.query;
  
  if (!id || typeof id !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Product ID is required',
    });
  }

  try {
    const productsCollection = await getProductsCollection();
    const product = await productsCollection.findOne({ _id: new ObjectId(id) });
    
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
      });
    }

    if (req.method === 'GET') {
      res.status(200).json({
        success: true,
        data: product,
      });
    } else if (req.method === 'PUT') {
      const updateData = req.body;
      updateData.updatedAt = new Date();
      
      const result = await productsCollection.updateOne(
        { _id: new ObjectId(id) },
        { $set: updateData }
      );
      
      if (result.matchedCount === 0) {
        return res.status(404).json({
          success: false,
          error: 'Product not found',
        });
      }
      
      res.status(200).json({
        success: true,
        data: { id, ...updateData },
      });
    } else if (req.method === 'DELETE') {
      const result = await productsCollection.deleteOne({ _id: new ObjectId(id) });
      
      if (result.deletedCount === 0) {
        return res.status(404).json({
          success: false,
          error: 'Product not found',
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'Product deleted successfully',
      });
    } else {
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      res.status(405).json({ success: false, error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('Error handling product:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export default handler;
