use sample_mflix

use playground

// 지금까지 학습했던 내용 위주의 연습문제 풀이
// 인덱싱 + python & mongodb
// Oracle + Docker + DBeaver + SQL
// Postgres SQL (feat. Supabase)

db.movies.find() // _id
db.comments.find() // movie_id

// 각 영화별 댓글수집 -> 오직 댓글만 찾아오는 구문
db.movies.aggregate([
  {
    $lookup: {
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
      movie_comments: {
        $map: {
          input: "$movie_comments",
          as: "comment",
          in: "$$comment.text"
        }
      }
    }
  },
  {
    $limit: 10
  }
])

// 평점이 존재하는 영화 중 최고 평점을 받은 영화제목 & 평점 출력
db.movies.aggregate([
  {$match: {"imdb.rating": {$ne: ""}}},
  {$sort: {"imdb.rating": -1}},
  {$limit: 1},
  {$project: {_id: 0, title: 1, "imdb.rating": 1}}
])

db.movies.aggregate([
  {$unwind: "$genres"},
  {
   $group: {_id: "$genres", avgRating: {$avg: "$imdb.rating"}} 
  },
  {
    $sort: {avgRating: -1}
  },
  {$limit: 1},
  {$project: {_id: 0, genre: "$_id", avgRating: 1}}
])

// 개봉연도별 평균상영시간 조회 및 평균상영시간이 가장 짧은 영화
db.movies.aggregate([
  {$group: {_id: "$year", avgRuntime: {$avg: "$runtime"}}},
  {$sort: {avgRuntime: 1}},
  {$limit: 1},
  {$project: {_id: 0, year: "$_id", avgRuntime: 1}}
])

db.movies.find()

// 국가별 가장 많은 영화를 제작한 감독과 해당 감독이 제작한 영화수
db.movies.aggregate([
  {$unwind: "$directors"},
  {$unwind: "$countries"},
  {$group: 
    {
      _id: {country: "$countries", director: "$directors"},
      count: {$sum: 1}
    }
  },
  {$sort: {count: -1}},
  {$group: 
    {
      _id: "$_id.country",
      topDirector: {$first: "$_id.director"},
      movieCount: {$first: "$count"}
    }
  },
  {
    $project: {
      _id: 0,
      country: "$_id",
      topDirectorNew: "$topDirector",
      movieCountNew: "$movieCount"
    }
  },
  {$sort: {movieCountNew: -1}}
])


