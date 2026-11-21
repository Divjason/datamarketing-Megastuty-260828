// [단문주석] 로컬컴퓨터 > db목록보기
show dbs

/*
[복문주석] 여러 줄(행) 주석처리 할 수 있음
특정 데이터베이스 선택 시, 사용 구문
*/
use megastudy_261111

// 비관계형 데이터베이스 : 데이터베이스 안에 컬렉션 한 개도 존재 x
// 특정 db 안에 컬렉션 조회하기
show collections

// SELECT * FROM test;
db.test.find()

// 데이터베이스의 메타데이터 조회
db.stats()

// 데이터베이스 삭제 쿼리 구문
db.dropDatabase()

// 컬렉션 삭제 쿼리 구문
db.test.drop()

// 컬렉션 생성 쿼리 구문
db.createCollection("test")

// 5242880 = 5MB
// 1bit = 0, 1
// 8bits = 1byte = 2^8
// 1kb = 10 * byte = 2^10
// 1mb = 5 * 2^10 * 2^10 = 5,242,880
db.createCollection("log", {
  capped: true, size: 5242880, max: 5000
    }
  )
 
show collections

db.log.isCapped()

db.log.renameCollection("test")


