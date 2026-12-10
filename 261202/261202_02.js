// 지금까지는 mongoDB > Aggregation 기본 문법 위주
// 복수의 Shard > Pipeline (기본 연산 위주)

db.movies.find()

// 기존 문서 > 특정 컬럼을 찾아오려고 할 때, $project
// bson > binary json (2진수를 사용하는 json 문법)
db.movies.aggregate([
  {$project: {title: 1, year: 1}},
  {$limit: 5}
])

db.movies.aggregate([
  {$project:
    {
    _id: 0, title: 1, year: 1,
    releasedIn: {
      $concat: ["$title", " (" ,{$toString: "$year"}, ")"]
      }
    }
  },
  {$limit: 5}
])

db.movies.find() // _id
db.comments.find() // _id

db.comments.aggregate([
  {$lookup: {
    from: "movies",
    localField: "movie_id",
    foreignField: "_id",
    as: "movie"}
  }
])

db.users.find()

db.users.aggregate([
  {$lookup:
    {
      from: "comments",
      localField: "email",
      foreignField: "email",
      as: "user_comments"
    }
  }
])

db.movies.aggregate([
  {$skip: 3}
])

db.movies.aggregate([
  {$match: {runtime: {$gte: 100}}},
  {$sort: {runtime: -1}},
  {$skip: 3},
  {$limit: 5}
])

db.movies.aggregate([
  {
    $facet: {
      movieCountByYear: [
        {$group: {_id: "$year", count: {$sum: 1}}}
      ],
      maxRatingByYear: [
        {$group: {_id: "$year", maxRating: {$max: "$imdb.rating"}}}
      ]
    }
  }
])

db.movies.aggregate([
  {$redact: {
      $cond: {
        if: {$gte: ["$imdb.rating", 7]},
        then: "$$KEEP",
        else: "$$PRUNE"
      }
    }
  }
])

