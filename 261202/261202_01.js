use sample_mflix

db.movies.find().limit(2)

// 연도별 출시된 영화
db.movies.aggregate([
  {$sort: {"year": 1, "released": 1}},
  {$limit: 10},
  {$sort: {_id: 1}}
])

db.movies.aggregate([
  {$sort: {"year": 1, "title": -1}},
  {$group: {_id: "$year", lastMovie: {$first: "$title"}}},
  {$sort: {_id: 1}}
])

// 
db.movies.aggregate([
  {$unwind: "$genres"},
  {$group: {_id: "$year", uniqueGenres: {$addToSet: "$genres"}}},
  {$sort: {_id: 1}}
])


