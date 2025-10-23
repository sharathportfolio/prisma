import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // const user = await prisma.user.create({
  //   data: {
  //     name: "jJane Doe",
  //     email: "jjanedoe@gmail.com"
  //   }
  // });
  // const users = await prisma.user.findMany();
  const users = await prisma.user.findMany({
    include: {
      articles:true
    }
  });

  // console.log(users);
  // const article = await prisma.article.create({
  //   data: {
  //     title: "First airticle",
  //     body: "First airticle",
  //     author: {
  //       connect: {
  //         id:2,
  //       }
  //     }
  //   }
  // })
  // console.log(article);
  // const articles = await prisma.article.findMany();
  // console.log(articles);
  // const user = await prisma.user.create({
  //   data: {
  //     name: "sharath",
  //     email: "sharath@gmail.com",
  //     articles: {
  //       create: {
  //         title: "sharath1",
  //         body:"body one"
  //       }
  //     }
  //   }
  // })
  // users.forEach((user) => {
  //   console.log(`${user.id}, ${user.name}`);
  //   user.articles.forEach((article) => {
  //     console.log(`Title: ${article.title}, Body:${article.body}`);
  //   })
    
  // })

  // const user = await prisma.user.update({
  //   where: {
  //     id:3
  //   },
  //   data: {
  //     name:"test1"
  //   }
  // })
  // console.log(user);
  // delet 
  const user = await prisma.user.delete({
    where: {
      id:1,
    }
  })
  console.log(user);
  
}

main().then(async () => {
  await prisma.$disconnect();
}).catch(async (err) => {
  console.log(err);
  await prisma.$disconnect();
})