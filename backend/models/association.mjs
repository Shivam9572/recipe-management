import  User  from "./user.mjs";
import Recipe from "./recipe.mjs";
import Collection from "./collection.mjs";
import CollectionRecipe from "./collectionrecipe.mjs";
import Favourite from "./favourite.mjs";
import Follow from "./follow.mjs";
import Rating from "./rating.mjs";
import Review from "./review.mjs";



User.hasMany(Recipe, { as: "recipes", foreignKey: "userId",onDelete:"CASCADE" });
Recipe.belongsTo(User, { foreignKey: "userId",onDelete:"CASCADE" });

//review
User.hasMany(Review,{onDelete:"CASCADE"});
Review.belongsTo(User,{onDelete:"CASCADE"});

Recipe.hasMany(Review,{onDelete:"CASCADE"});
Review.belongsTo(Recipe,{onDelete:"CASCADE"});

//rating
User.hasMany(Rating,{onDelete:"CASCADE"});
Rating.belongsTo(User,{onDelete:"CASCADE"});

Recipe.hasMany(Rating,{onDelete:"CASCADE"});
Rating.belongsTo(Recipe,{onDelete:"CASCADE"});

//favourite
User.belongsToMany(Recipe,{through:Favourite,onDelete:"CASCADE"});
Recipe.belongsToMany(User,{through:Favourite,onDelete:"CASCADE"});

//collections
User.hasMany(Collection,{onDelete:"CASCADE"});
Collection.belongsTo(User,{onDelete:"CASCADE"});

Collection.belongsToMany(Favourite, { through: CollectionRecipe, foreignKey: "collectionId", otherKey: "favouriteId" ,onDelete:"CASCADE"});
Favourite.belongsToMany(Collection, { through: CollectionRecipe, foreignKey: "favouriteId", otherKey: "collectionId",onDelete:"CASCADE" });

Favourite.belongsTo(Recipe,{foreignKey:"recipeId"});

//follow
User.hasMany(Follow, { foreignKey: 'followerId', as: 'followingList' ,onDelete:"CASCADE"});
User.hasMany(Follow, { foreignKey: 'followingId', as: 'followersList',onDelete:"CASCADE" });
Follow.belongsTo(User, { foreignKey: 'followerId', as: 'follower',onDelete:"CASCADE" });
Follow.belongsTo(User, { foreignKey: 'followingId', as: 'following' ,onDelete:"CASCADE"});

User.belongsToMany(User,{through:Follow,as:"followers",foreignKey:"followingId",otherKey:"followerId",onDelete:"CASCADE"});
User.belongsToMany(User,{through:Follow,as:"following",foreignKey:"followerId",otherKey:"followingId",onDelete:"CASCADE"});



export default  {User,Recipe,Collection,CollectionRecipe,Favourite,Follow,Rating,Review};