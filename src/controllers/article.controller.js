import {StatusCodes} from 'http-status-codes';
import asyncHandler from './../utils/asyncHandler.js';




export const createArticleController = asyncHandler(async(req,res)=>{
    const article = await createArticle(req.body);

    res.status(StatusCodes.CREATED).json({
        success: true,
        message: 'Article created successfully',
        data: article
    })
});

export const getArticlesController = asyncHandler(async(req,res)=>{
    const result = await getArticles(req.query);

    res.status(StatusCodes.OK).json({
        success: true,
        message: 'Article fetched Successfully',
        data: result.items,
        pagination: result.pagination
    });

});

export const getArticleByIdController = asyncHandler(async(req,res)=>{
    const result = await getArticleById(req.params.id);
    
    res.status(StatusCodes.OK).json({
        success: true,
        message: 'Article fetched successfully',
        data: article
    });

});

export const updateArticleController = asyncHandler(async(req,res)=>{
    const result = await updateArticle(req.params.id, req.body);
    
    result.status(StatusCodes.OK).json({
        success: true,
        message: 'Article updated successfully',
        data: article
    });
    
});

export const deleteArticleController = asyncHandler(async(req,res)=>{
    await deleteArticle(req.params.id);

    res.status(StatusCodes.OK).json({
        success: true,
        message: 'Article deleted successfully'
    })
});
