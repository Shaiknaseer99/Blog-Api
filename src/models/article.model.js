import mongoose from 'mongoose';
import slugify from 'slugify'

const articleSchema = new mongoose.Schema({
     title: {
        type: String,
        required: true,
        trim: true,
        minLenght: 3,
        maxLenght: 180
     },
     slug: {
        type: String , 
        unique: true,
        index: true
     },
     content: {
        type: String,
        required: true,
        minLength: 30
     },
     author: {
        type: String,
        required: true,
        trim: true,
        maxLength: 30
     },
     tags: {
        type: [String],
        default: [],
        set: (tags) => tags.map((tag) => tag.trim().toLowerCase())
     },
     published: {
        type: Boolean , 
        default: false,
        index: true
     },
     publishedAt: {
        type: Date , 
        default: null , 
        index: true
     }
},
{
    timestamps : true,
    versionKey : false
}
);


articleSchema.pre('save' , function(next) {
    if(this.title) {
        this.slug = slugify(this.title , {lower : true , strict : true, trim:true});
    }
    if(this.published && !this.publishedAt) {
        this.publishedAt = new Date();
    }
    if(!this.published) {
        this.publishedAt = null;
    }
    next();
});

articleSchema.index({title: 'text' , content: 'text',tags : 'text'});
articleSchema.index({createdAt: -1})


const Article = mongoose.model('Article',articleSchema);

export default Article;