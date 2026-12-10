db.movies.find()

// 장르별 사용횟수 내림차순 정렬
db.movies.aggregate([
  {$unwind: "$genres"},
  {$group: {_id: "$genres", count: {$sum: 1}}},
  {$sort: {count: -1}},
  {$project: {_id: 0, genre: "$_id", movieCount: "$count"}}
])

// 평균평점이 가장 높은 감독과 해당 감독의 실제 평균평점 조회
// mongoDB : unwind > bigQuery : unnest

db.movies.aggregate([
  {$unwind: "$directors"},
  {$group: {_id: "$directors", avgRating: {$avg: "$imdb.rating"}}},
  {$sort: {avgRating: -1}},
  {$limit: 1},
  {$project: {_id: 0, director: "$_id", avgRating: "$avgRating"}}
])

// 말로만이라도 설명 > 코드 x
// 각 영화의 제목과 해당 영화에 대해 댓글을 남긴 사용자들을 출력!

db.movies.find() // _id
db.comments.find() // movie_id

db.movies.aggregate([
  {
    $lookup: 
    {
      from: "comments",
      localField: "_id",
      foreignField: "movie_id",
      as: "movie_comments"
    }
  },
  {
    $project:
      {
        _id: 0,
        title: 1,
        users: "$movie_comments.name"
      }
  }
])

use test03

db.users.find()



