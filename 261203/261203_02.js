// 각 연도별로 가장 많은 평점을 받은 영화의 제목과 평점을 출력

db.movies.find()

db.movies.aggregate([
  {$match: {"imdb.rating": {$ne: ""}}},
  {$sort: {"year": 1, "imdb.rating": -1}},
  {$group:
    {
      _id: "$year",
      title: {$first: "$title"},
      maxRating: {$first: "$imdb.rating"}
    }
  },
  {$project: {
      _id: 0,
      year: "$_id",
      title: "$title",
      maxRating: "$maxRating"
    }
  },
  {$sort: {maxRating: -1}}
])