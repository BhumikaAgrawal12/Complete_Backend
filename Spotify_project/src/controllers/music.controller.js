const musicModel=require('../models/music.model');
const albumModel=require('../models/album.model');
const jwt=require('jsonwebtoken');
const {uploadFile}=require('../services/storage.service');


async function createMusic(req,res){
     
        const title=req.body.title;
        const file=req.file;

        const result=await uploadFile(file.buffer.toString("base64"));
        const music=await musicModel.create({
            uri:result.url,
            title,
            artist:req.user.id
        }) 

        return res.status(201).json({
            message:"Music created successfully",
            music:{
                id:music._id,
                uri:music.uri,
                title:music.title,
                artist:req.user.id,  
            }
        })
        console.log(result);
    
}

async function createAlbum(req,res){
    const {title,musics} = req.body;
        const album=await albumModel.create({
            title,
            artist:req.user.id,
            musics,
        })
        res.status(201).json({
            message:"Album created successfully",
            album:{ 
                id:album._id,
                title:album.title,
                artist:album.artist,    
                musics:album.musics
            }
        })
}


async function getAllMusics(req,res){
    const musics=await musicModel.find()
    .skip(2)
    .limit(2)
    .populate("artist","username email");//populate se artist ki sari details dega instead of just id


    res.status(200).json({
        message:"Musics fetched successfully",
        musics
    });
}


async function getAllAlbums(req,res){
    const albums=await albumModel.find().select("title artist").populate("artist","username email");//populate se artist ki sari details dega instead of just id
    res.status(200).json({
        message:"Albums fetched successfully",
        albums:albums
    });
}

async function getAlbumById(req,res){
    const albumId=req.params.albumId;
    const album=await albumModel.findById(albumId).populate("artist","username email").populate("musics","title uri");  

    res.status(200).json({
        message:"Album fetched successfully",
        album
    });
}

module.exports={createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById}