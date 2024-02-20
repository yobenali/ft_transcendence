import axios from "axios";
import React, { useEffect, useRef, useState } from "react"
import { io, Socket } from 'socket.io-client';
import { User } from "./Chat";
import './Game.css';
import { Customs } from "./GameCustoms";
import img from '../src/assets/home/Friends.png'

interface socketRsp {
    Player1Y: number
    Player2Y: number
    ballX: number
    ballY: number
}
// const socket = io(process.env.REACT_APP_backURL+'', {transports: ['websocket']})

function GameSetup({socket, Customs}: {socket: Socket, Customs: Customs}):JSX.Element {
    const [minutes, setMinutes] = useState<number>(-1)
    const [seconds, setSeconds] = useState<number>(-1)
    const [deadline, setDeadline] = useState(new Date())
    const [P1score, setP1score] = useState<number>(0)
    const [P2score, setP2score] = useState<number>(0)
    const [P1ID, setP1ID] = useState<number>(0)
    const [P2ID, setP2ID] = useState<number>(0)
    const [P1, setP1] = useState<User>()
    const [P2, setP2] = useState<User>()
    const [socketRsp, setSocketRsp] = useState<socketRsp>({
        "Player1Y":0 ,
        "Player2Y": 0,
        'ballX': 0,
        'ballY': 0,
    })
    if (minutes === -1 && seconds === -1){
      socket.emit('getTime')
    }
    const handleQuit= () =>{
      socket.emit('quitGame')
  }
    socket.on('getTime', (msg)=>{
      setDeadline(msg)})
      
      socket.on("UpdateScore", (msg)=>{
        setP1score(msg.P1score)
        setP2score(msg.P2score)
      })
      
      let t : any= new Date(deadline)
      setInterval(()=>{
        let t1 : any= new Date(Date.now())
        let diff = new Date(t-t1)
        setMinutes(Math.abs(Math.floor((diff.getTime() / 1000 / 60) % 60)))
        setSeconds(Math.abs(Math.floor((diff.getTime() / 1000) % 60)))
      }, 1000)
      
    socket.on('Players', (msg)=>{
        setSocketRsp(msg)
    })


    
    if (P1ID === 0 && P2ID === 0){
      socket.emit("Players_ids")
      console.log('emiting from game')
    }
    socket.on('Players_ids', (obj)=>{
      console.log('ids are :', obj)
      setP1ID(obj.P1ID)
      setP2ID(obj.P2ID)
    })
    const fetchUsers = async () => {
      try{
        const response = await axios.get(process.env.REACT_APP_backURL+"/profile/id/"+P1ID, { withCredentials: true });
        console.log('=>', response.data)
        setP1(response.data)
        const rsp = await axios.get(process.env.REACT_APP_backURL+"/profile/id/"+P2ID, { withCredentials: true });
        console.log('=>', rsp.data)
        setP2(rsp.data)
      }catch(e){
        console.log('in game', e)
      }
    }
    useEffect(()=>{
        socket.emit("game", 'init')
        console.log(Customs)
        fetchUsers()

        // if (P1ID !== 0 && P2ID !== 0){
        // }
    },[])
    return (
      <div className="gameoverlay">
        <img src={img} id="IMAGE" alt="" style={{display:"none"}}/>
      <div className="game-container">
        <h1 className="TIME" > {minutes}:{seconds}</h1>
      <div className="cadre">
        {/* <ResponsiveCanvas /> */}
      <Canvas obj={socketRsp} socket={socket} customs={Customs}/>
      <div className="game-info">
        <div className="pl-home">Player 1
          <div className="pl-home-score">{P1score}</div>
        </div>
        
        <div className="pl-away">Player 2
        <div className="pl-home-score">{P2score}</div></div>
        {/* <div className="pl-home">Player 1</div> */}
      </div>
        {/* <div className="player-info">
          <p className="player-name">Player Name</p>
        </div>
        <div className="score">
          <div className="player-score">{P1score}</div>
          <div className="score-separator">:</div>
          <div className="opponent-score">{P2score}</div>
        </div>
    // } */}
        {/* <div className="opponent-info">
          <p className="opponent-name">{P2?.name}</p>
          <img src={P2?.image} width={100} height={100}></img>
        </div> */}
      </div>
        <div onClick={handleQuit} className="quit-game">Quit Game</div>
    </div>
    </div>
    )
}

function Canvas({obj, socket, customs}: {obj: socketRsp, socket: Socket, customs: Customs}):JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement|null>(null)
  const [ballColor, setBallColor] = useState<string>()
  const [P1paddleColor, setP1paddleColor] = useState<string>()
  const [P2paddleColor, setP2paddleColor] = useState<string>()
  const [width, setWidth] = useState<number>()
  const [height, setHeight] = useState<number>()
  const [ballX, setBallX] = useState<number>(obj.ballX)
  const [ballY, setBallY] = useState<number>(obj.ballY)
  const [moveBallX, setMoveBallX] = useState<number>(1)
  const [moveBallY, setMoveBallY] = useState<number>(1)
  const [player1Y, setPlayer1Y] = useState<number>(obj.Player1Y)
  const [player2Y, setPlayer2Y] = useState<number>(obj.Player2Y)
  const [gameSockets, setGameSockets] = useState<socketRsp>()

  const u = 1

  // socket.on('game', (message)=>{
  //   console.log(message)
  // })

  const drawMap = (context:CanvasRenderingContext2D) => {
    const img = document.getElementById('IMAGE') as HTMLImageElement;
    context.drawImage(img , 0, 0, width+30, height+20);
    // context.fillStyle = '#000000'
    // context.fillRect(0, 0, width, height)
    // context.fillStyle = '#FFFFFF'
    // context.fillRect(5, 5, width-10, 10)
    // context.fillRect(5, height-15,width-10, 10)
    // context.fillStyle = '#FFFFFF'
    // context.strokeStyle = "#FFFFFF"
    // context.beginPath()
    // context.lineWidth = 3
    // context.setLineDash([])
    // context.arc(width/2, height/2, 25, 0, 2* Math.PI)
    // context.stroke()
    // context.setLineDash([5, 10])
    // context.moveTo(width/2, 5)
    // context.lineTo(width/2, height/2-30)
    // context.moveTo(width/2, height/2+30)
    // context.lineTo(width/2, height-20)
    // context.setLineDash([])
    // context.stroke()
  }

  const drawBall = (x: number, y: number, context:CanvasRenderingContext2D) =>{
    context.beginPath()
    context.fillStyle = ballColor
    context.arc(x, y, 14*(height/720), 0, 2*Math.PI)
    context.fill()
    context.stroke()
  }
  const drawPaddle = (context: CanvasRenderingContext2D) => {
    context.beginPath()
    context.fillStyle = P1paddleColor
    context.fillRect(20, player1Y -100*(height/720), 15, 200*(height/720))
    context.stroke()  
    
    context.beginPath()
    context.fillStyle = P2paddleColor
    context.fillRect(width-35, player2Y-100*(height/720) , 15, 200*(height/720))
    context.stroke()  
  }
  // useEffect(()=>{
    //   initGame()
    // })
    const draw = () =>{
      const canvas = canvasRef.current
      if (!canvas) return 
      const context = canvas.getContext('2d')
      if (!context) return
      let x: number;
      let y: number;
      // context.clearRect(0,0,width, height)
      setPlayer1Y(obj.Player1Y*(height/720))
      setPlayer2Y(obj.Player2Y*(height/720))
      setBallX(obj.ballX*(width/1080))
      setBallY(obj.ballY*(height/720))


      drawMap(context)
      // drawBall(ballX, ballY, context)
      // drawPaddle(context)
      setTimeout(()=>{
        socket.emit('Update', 'game info')
        }, 300)
      }
        
    const handlePress = (e: KeyboardEvent) =>{
        if (e.key == "z" ){
          socket.emit('UpdatePlayersY', 'moveUp')

          }
          else if (e.key == 's'){  
            // setPlayer1Y((player1Y)=> player1Y+10)
            socket.emit('UpdatePlayersY', 'moveDown')
      }
      console.log(e.key)  
    }
  useEffect(()=>{
  }, [])
  useEffect(() => {
    setWidth(window.innerWidth*0.75 > 1080 ? 1080: window.innerWidth*0.75)
    setHeight(window.innerHeight*0.75 > 720? 720 : window.innerHeight*0.75)
    // console.log('width :', width)
    // console.log('height :', height)
    // console.log('P1paddle :',customs.P1PaddleColor)
    // console.log('P2paddle :',customs.P2PaddleColor)
    setBallColor(customs.ballColor)
    setP1paddleColor(customs.P1PaddleColor)
    setP2paddleColor(customs.P2PaddleColor)
    setGameSockets(obj)
    // if (gameSockets){
      window.addEventListener("keydown", handlePress)
      window.requestAnimationFrame(draw)
      return ()=>{
        window.removeEventListener('keydown', handlePress)
      }
  }, [obj,  player1Y, player2Y, ballX, ballY, height, width])

  return (<canvas ref={canvasRef} width={width} height={height}/>)
}

export default GameSetup
