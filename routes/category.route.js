import express from 'express';
import {Category} from "../models/category.model.js";

const router = express.Router();


router.get('/', async (req, res) => {

  try {
    const categories = await Category.find();

    if (categories.length === 0) {
      res.send({message: req.t('noCategories')});
      return;
    }

    res.send(categories);
  } catch (error) {
    res.status(500).send({message: error.message});
  }

})


router.get('/:id', async (req, res) => {

  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).send({message: req.t("categoryNotFound")})
    }

    res.send(category);

  } catch (error) {
    res.status(500).send({message: error.message});
  }

})


router.post('/', async (req, res) => {

  try {
    if (!req.body.name || req.body.name.trim().length < 3) {
      return res.status(400).send({
        message: req.t('categoryNameValidation')
      });
    }

    const newCategory = await Category.create({name: req.body.name,});


    return res.status(201).send(newCategory);

  } catch (error) {
    return res.status(500).send({message: error.message});
  }
})

router.put("/:id", async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
    })

    if (!category) {
      return res.status(404).send({message: req.t("categoryNotFound")})
    }

    return res.send({message: req.t("categoryUpdatedSuccessfully")})

  } catch (err) {
    res.status(400).send({message: err.message});
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id)

    if (!category) {
      return res.status(404).send({message: req.t("categoryNotFound")})
    }

    return res.send({message: req.t("categoryDeletedSuccessfully")})
  } catch (err) {
    res.status(400).send({message: err.message});
  }
})

export default router;