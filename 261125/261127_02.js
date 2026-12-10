// 특정 DB 접속 구문
use sample_mflix

// 기본문법 구문
db.movies.find()

// aggregation문법 구문
// $match : 특정 조건에 부합하는 값을 조회
db.movies.aggregate([
  {$match: {year: 1995}}
])

// $group : groupby (특정 컬럼 내 그룹핑)
// _id : 해당 키가 그룹의 대상
db.comments.find()

db.comments.aggregate([
  {$group: {
    _id: "$movie_id",
    commentCount: {$sum: 1}
  }}
])

db.movies.aggregate([
  {
    $group: {
      _id: "$year",
      releasedCount: {$sum: 1}
    }
  }
])

db.movies.aggregate([
  {
    $group: {
      _id: "$year",
      runTime: {$avg: "$runtime"}
    }
  }
])

db.movies.aggregate([
  {
    $group: {
      _id: "$year",
      runTime: {$avg: "$imdb.rating"}
    }
  }
])

db.movies.aggregate([
  {
    $group: {
      _id: "$year",
      minRating: {$min: "$imdb.rating"},
      maxRating: {$max: "$imdb.rating"}
    }
  }
])

db.movies.aggregate([
  {
    $group: {
      _id: "$year",
      titles: {$push: "$title"}
    }
  }
])

// 기본문법 구문
db.users.updateOne(
  {name: "유진"},
  {$push: {hobbies: "운동"}}
)

db.movies.aggregate([
  {$unwind: "$genres"},
  {
    $group: {
      _id: "$year",
      genres: {$addToSet: "$genres"}
    }
  }
])

db.movies.aggregate([
  {$sort: {"year": 1, "title": 1}},
  {
    $group: {
      _id: "$year",
      firstMovie: {$first: "$title"},
      lastMovie: {$last: "$title"}
    }
  }
])

db.movies.aggregate([
  {$match: {year: {$gte: 2000}}},
  {$count: "movies_since_2000"}
])

db.movies.aggregate([
  {$sort: {"year": 1, "title": 1}},
  {$limit: 10}
])

db.movies.aggregate([
  {$unwind: "$genres"},
  {$limit: 10}
])

db.movies.aggregate([
  {$sort: {"imdb.rating": 1}},
  {$limit: 10}
])





