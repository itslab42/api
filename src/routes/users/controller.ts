import { Request, Response } from 'express'

export const showMe = (req: Request, res: Response) => {
  res.json(req.user)
}
