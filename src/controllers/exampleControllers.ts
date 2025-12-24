import { RequestHandler } from "express";

// ✅ DEFINE THE TYPE
interface IExampleData {
  name: string;
  id: string;
}

export const exampleController: RequestHandler = async (req, res, next) => {
  try {
    res.json({ message: "Example API working!" });
  } catch (error) {
    next(error);
  }
};

export const createExample: RequestHandler = async (req, res, next) => {
  try {
    const { name, id }: IExampleData = req.body;
    
    // Your logic here
    res.json({ 
      message: "Example created successfully",
      data: { name, id }
    });
  } catch (error) {
    next(error);
  }
};