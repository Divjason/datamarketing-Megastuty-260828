db.movies.find() // _id
db.comments.find() // movie_id

db.movies.aggregate([
  {
    "$lookup": {
      from: "comments",
      localField: "_id",
      foreignField: "movie_id",
      as: "movie_comments"
    }
  },
  {
    $project: {
      _id: 0,
      title: 1,
      movie_comments: 1
    }
  }
])